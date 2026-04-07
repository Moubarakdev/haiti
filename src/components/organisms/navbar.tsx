'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, Sparkles, History, MapPin, BookOpen, Trophy, Crown } from 'lucide-react';

interface NavBarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  xp: number;
  level: number;
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Accueil', icon: Globe },
  { id: 'narrate', label: 'Narration IA', icon: Sparkles },
  { id: 'timeline', label: 'Chronologie', icon: History },
  { id: 'paths', label: 'Parcours', icon: MapPin },
  { id: 'quiz', label: 'Quiz', icon: BookOpen },
  { id: 'badges', label: 'Badges', icon: Trophy },
] as const;

export function NavBar({ activeSection, onNavigate, xp, level }: NavBarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md shadow-lg border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-600">
              Ayiti
            </span>
            <span className="hidden sm:inline text-sm text-muted-foreground">Histoire</span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  activeSection === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
              <Crown className="w-4 h-4 text-amber-500" />
              <span className="text-sm font-semibold text-amber-700 dark:text-amber-300">
                Niv. {level}
              </span>
              <span className="text-xs text-amber-500">{xp} XP</span>
            </div>
            <div className="md:hidden flex items-center gap-1">
              {NAV_ITEMS.filter((n) => n.id !== 'hero').map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
