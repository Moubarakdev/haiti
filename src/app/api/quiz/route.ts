import { NextRequest, NextResponse } from 'next/server';
import { QUIZ_QUESTIONS } from '@/lib/haiti-data';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const theme = searchParams.get('theme') || 'all';
  const count = parseInt(searchParams.get('count') || '5');

  let filtered = QUIZ_QUESTIONS;
  if (theme !== 'all') {
    filtered = QUIZ_QUESTIONS.filter(q => q.theme === theme);
  }

  // Shuffle and take the requested count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  const questions = shuffled.slice(0, Math.min(count, shuffled.length));

  return NextResponse.json(
    { success: true, questions, total: filtered.length },
    { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
  );
}
