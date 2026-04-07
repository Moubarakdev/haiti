'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { COUNTRY_CONNECTIONS } from '@/lib/haiti-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { SectionHeader } from '@/components/molecules/section-header';
import { NarrationCard } from '@/components/molecules/narration-card';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { useToast } from '@/hooks/use-toast';
import type { NarrationSource } from '@/types';

export function CountrySelector() {
  const { setCountry, addCountryExplored, earnBadge, addXP } = useAppStore();
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [narration, setNarration] = useState('');
  const [narrationSources, setNarrationSources] = useState<NarrationSource[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const filteredCountries = COUNTRY_CONNECTIONS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.nameFr.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelectCountry = useCallback(
    async (countryCode: string) => {
      setSelectedCountry(countryCode);
      setCountry(countryCode);
      addCountryExplored(countryCode);
      setIsGenerating(true);
      setNarration('');
      setNarrationSources([]);
      earnBadge('first_narration');
      addXP(20);

      try {
        const res = await fetch('/api/narrate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ countryCode }),
        });

        if (!res.ok) throw new Error('Failed to generate narration');
        const data = await res.json();

        if (data.success) {
          setNarration(data.narration);
          if (data.sources) setNarrationSources(data.sources);
          toast({
            title: 'Narration générée !',
            description: `Découvrez les liens entre ${data.countryName} et Haïti`,
          });
        }
      } catch {
        toast({
          title: 'Erreur',
          description: 'Impossible de générer la narration. Réessayez.',
          variant: 'destructive',
        });
      } finally {
        setIsGenerating(false);
      }
    },
    [setCountry, addCountryExplored, earnBadge, addXP, toast],
  );

  const selectedCountryData = selectedCountry
    ? COUNTRY_CONNECTIONS.find((c) => c.code === selectedCountry)
    : null;

  return (
    <section id="narrate" ref={sectionRef} className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Narration IA Personnalisée',
              icon: Sparkles,
              className: 'bg-red-500/10 text-red-600 border-red-500/20',
            }}
            title="D'où venez-vous ?"
            description="Sélectionnez votre pays et l'IA vous révélera les liens historiques fascinants entre votre nation et Haïti."
          />

          <motion.div variants={fadeInUp} className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher un pays..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 h-12 rounded-xl bg-card border-border"
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 mb-12"
          >
            {filteredCountries.map((c) => (
              <motion.button
                key={c.code}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectCountry(c.code)}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  selectedCountry === c.code
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/20 shadow-lg shadow-red-500/10'
                    : 'border-border bg-card hover:border-red-300 hover:shadow-md'
                }`}
              >
                <span className="text-2xl mb-2 block">{c.icon}</span>
                <span className="font-medium text-sm block">{c.nameFr}</span>
                <span className="text-xs text-muted-foreground block mt-1 line-clamp-2">
                  {c.connection.substring(0, 50)}...
                </span>
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            {(isGenerating || narration) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-3xl mx-auto"
              >
                <NarrationCard
                  countryIcon={selectedCountryData?.icon || '🌍'}
                  countryName={selectedCountryData?.nameFr || ''}
                  isGenerating={isGenerating}
                  narration={narration}
                  sources={narrationSources}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
