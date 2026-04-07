import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import { COUNTRY_CONNECTIONS } from '@/lib/haiti-data';
import { checkRateLimit, getCachedNarration, setCachedNarration } from '@/lib/redis';

const SYSTEM_PROMPT = `Tu es un historien et narrateur captivant spécialiste de l'histoire d'Haïti. Tu racontes l'histoire de manière engageante, accessible et personnalisée.

Directives :
- RAconte en français de manière fluide et narrative, comme un conteur
- Inclus des anecdotes historiques fascinantes et des détails peu connus
- Fais des liens concrets entre le pays de l'utilisateur et Haïti
- Utilise un ton passionné mais respectueux
- Structure ta réponse avec des sections claires (3-4 paragraphes)
- Chaque paragraphe doit avoir un sous-titre en gras
- Intègre des informations issues des sources web fournies pour enrichir ton récit
- Termine par une réflexion inspirante sur la connexion entre les peuples
- Limite ta réponse à environ 400-500 mots
- Ne mentionne PAS que tu es une IA`;

let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';
  if (await checkRateLimit(ip)) {
    return NextResponse.json(
      { error: 'Trop de requêtes. Réessayez dans une minute.' },
      { status: 429 }
    );
  }

  try {
    const { countryCode, userName } = await request.json();

    if (!countryCode) {
      return NextResponse.json({ error: 'Country code is required' }, { status: 400 });
    }

    const countryData = COUNTRY_CONNECTIONS.find(c => c.code === countryCode);
    if (!countryData) {
      return NextResponse.json({ error: 'Country not found' }, { status: 404 });
    }

    // Serve from Redis cache if available (99%+ hit rate — only ~50 countries)
    const cached = await getCachedNarration(countryCode);
    if (cached) {
      return NextResponse.json(JSON.parse(cached));
    }

    const zai = await getZAI();

    // Step 1: Search the web for real-time sources about the connection
    let searchResults: Array<{ url: string; name: string; snippet: string; host_name: string }> = [];
    try {
      const searchQuery = `histoire liens ${countryData.nameFr} Haïti relation historique`;
      const results = await zai.functions.invoke('web_search', {
        query: searchQuery,
        num: 5,
      });
      if (Array.isArray(results) && results.length > 0) {
        searchResults = results.map((r: { url: string; name: string; snippet: string; host_name: string }) => ({
          url: r.url,
          name: r.name,
          snippet: r.snippet,
          host_name: r.host_name,
        }));
      }
    } catch (searchError) {
      console.error('Web search failed, continuing without live results:', searchError);
    }

    // Step 2: Build enriched prompt with search results
    const searchContext = searchResults.length > 0
      ? `\n\nVoici des sources web actuelles que tu peux utiliser pour enrichir ta narration :\n${searchResults.map((r, i) => `${i + 1}. "${r.name}" (${r.host_name}): ${r.snippet}`).join('\n')}`
      : '';

    const userPrompt = `L'utilisateur vient de ${countryData.nameFr}. Raconte l'histoire fascinante des liens historiques entre ${countryData.nameFr} et Haïti. Voici ce que nous savons sur leur connexion : "${countryData.connection}". Développe cette connexion avec des détails historiques précis, des anecdotes, et montre comment ces deux pays sont reliés à travers l'histoire.${searchContext}`;

    // Step 3: Generate narration enriched with web data
    const completion = await zai.chat.completions.create({
      messages: [
        { role: 'assistant', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
      thinking: { type: 'disabled' },
    });

    const narration = completion.choices[0]?.message?.content;

    if (!narration) {
      return NextResponse.json({ error: 'Failed to generate narration' }, { status: 500 });
    }

    // Step 4: Format sources for the frontend
    const sources = searchResults.slice(0, 5).map(r => ({
      title: r.name,
      url: r.url,
      domain: r.host_name,
    }));

    const responsePayload = {
      success: true,
      country: countryCode,
      countryName: countryData.nameFr,
      narration,
      sources,
      searchPerformed: searchResults.length > 0,
    };

    // Cache the result for 24h — shared across all instances
    await setCachedNarration(countryCode, JSON.stringify(responsePayload));

    return NextResponse.json(responsePayload);
  } catch (error) {
    console.error('Narration API error:', error);
    return NextResponse.json(
      { error: 'Failed to generate narration' },
      { status: 500 }
    );
  }
}
