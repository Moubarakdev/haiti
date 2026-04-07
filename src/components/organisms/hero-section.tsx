'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Sparkles, Compass, ArrowRight, Play, ChevronRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { TIMELINE_EVENTS, QUIZ_QUESTIONS, THEMATIC_PATHS } from '@/lib/haiti-data';

interface HeroSectionProps {
  onStart: () => void;
}

const STATS = [
  { value: String(TIMELINE_EVENTS.length), label: 'Événements clés' },
  { value: String(QUIZ_QUESTIONS.length), label: 'Questions quiz' },
  { value: String(THEMATIC_PATHS.length), label: 'Parcours thématiques' },
] as const;

export function HeroSection({ onStart }: HeroSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero-haiti.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={fadeInUp} className="mb-6">
            <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 px-4 py-2 text-sm backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-1" />
              Narration IA Personnalisée
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display text-white mb-6 tracking-tight"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-red-400 to-amber-200">
              Ayiti
            </span>
            <br />
            <span className="text-3xl sm:text-4xl md:text-5xl text-white/90">
              L&apos;Histoire d&apos;Haïti comme vous ne l&apos;avez jamais entendue
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed">
            Sélectionnez votre pays et laissez l&apos;IA vous raconter les liens fascinants
            qui vous relient à la première République noire au monde.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onStart}
              size="lg"
              className="bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-red-900/30 transition-all duration-300 hover:shadow-xl hover:shadow-red-900/40 hover:-translate-y-0.5"
            >
              <Compass className="w-5 h-5 mr-2" />
              Commencer l&apos;Exploration
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={onStart}
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl backdrop-blur-sm"
            >
              <Play className="w-5 h-5 mr-2" />
              Parcours Guidé
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-amber-300">{stat.value}</div>
                <div className="text-xs sm:text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ChevronRight className="w-6 h-6 rotate-90" />
      </motion.div>
    </section>
  );
}
