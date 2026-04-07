'use client';

import { useEffect, useCallback } from 'react';
import { useAppStore } from '@/lib/store';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { NavBar } from '@/components/organisms/navbar';
import { HeroSection } from '@/components/organisms/hero-section';
import { CountrySelector } from '@/components/organisms/country-selector';
import { TimelineSection } from '@/components/organisms/timeline-section';
import { ThematicPathsSection } from '@/components/organisms/thematic-paths-section';
import { QuizSection } from '@/components/organisms/quiz-section';
import { BadgesSection } from '@/components/organisms/badges-section';
import { CulturalGallery } from '@/components/organisms/cultural-gallery';
import { SiteFooter } from '@/components/organisms/site-footer';

const SECTION_IDS = ['hero', 'narrate', 'timeline', 'paths', 'quiz', 'badges'] as const;

function useInitUser() {
  const { userId, setUser } = useAppStore();
  useEffect(() => {
    if (!userId) {
      setUser(crypto.randomUUID());
    }
  }, [userId, setUser]);
}

export default function HaitiHistoryPage() {
  useInitUser();

  const { xp, level, activeSection, setActiveSection } = useAppStore();

  const handleNavigate = useCallback(
    (section: string) => {
      setActiveSection(section);
      const el = document.getElementById(section);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    [setActiveSection],
  );

  useScrollSpy(SECTION_IDS, setActiveSection);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <NavBar activeSection={activeSection} onNavigate={handleNavigate} xp={xp} level={level} />

      <main className="flex-1">
        <HeroSection onStart={() => handleNavigate('narrate')} />
        <CountrySelector />
        <TimelineSection />
        <ThematicPathsSection />
        <QuizSection />
        <CulturalGallery />
        <BadgesSection />
      </main>

      <SiteFooter />
    </div>
  );
}
