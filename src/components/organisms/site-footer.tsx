'use client';

import { Heart, Globe } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export function SiteFooter() {
  return (
    <footer className="bg-card border-t border-border py-8 px-4 sm:px-6 mt-auto">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-display bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-amber-600 mb-3">
              Ayiti Histoire
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Plateforme éducative immersive dédiée à l&apos;histoire d&apos;Haïti.
              Découvrez, apprenez et partagez.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Explorer</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#narrate" className="hover:text-foreground transition-colors">Narration IA</a></li>
              <li><a href="#timeline" className="hover:text-foreground transition-colors">Chronologie</a></li>
              <li><a href="#paths" className="hover:text-foreground transition-colors">Parcours</a></li>
              <li><a href="#quiz" className="hover:text-foreground transition-colors">Quiz</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">À propos</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Propulsé par l&apos;Intelligence Artificielle</li>
              <li>Données historiques vérifiées</li>
              <li>Apprentissage ludique</li>
            </ul>
          </div>
        </div>
        <Separator className="mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 Ayiti Histoire. Fait avec{' '}
            <Heart className="w-3 h-3 inline text-red-500" /> pour la communauté.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Globe className="w-4 h-4" />
            Ayiti — Terre de Montagnes
          </div>
        </div>
      </div>
    </footer>
  );
}
