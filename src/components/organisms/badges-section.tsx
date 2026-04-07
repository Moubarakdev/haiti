'use client';

import { motion } from 'framer-motion';
import { Trophy, Crown, Zap, Globe, Check, ScrollText } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { BADGES, THEMATIC_PATHS } from '@/lib/haiti-data';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { SectionHeader } from '@/components/molecules/section-header';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';

export function BadgesSection() {
  const { earnedBadges, xp, level, countriesExplored, quizHistory, completedPaths } = useAppStore();
  const nextLevelXP = level * 100;
  const currentLevelXP = xp - (level - 1) * 100;

  return (
    <section id="badges" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Récompenses',
              icon: Trophy,
              className: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
            }}
            title="Votre profil d'explorateur"
            description="Suivez votre progression, collectez des badges et devenez un maître de l'histoire d'Haïti."
          />

          <motion.div variants={fadeInUp} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <Card className="text-center p-6 bg-gradient-to-b from-amber-50 to-card dark:from-amber-950/20 dark:to-card">
              <Crown className="w-8 h-8 text-amber-500 mx-auto mb-2" />
              <div className="text-3xl font-bold text-amber-600">{level}</div>
              <div className="text-sm text-muted-foreground">Niveau</div>
              <Progress value={(currentLevelXP / nextLevelXP) * 100} className="h-2 mt-3" />
              <div className="text-xs text-muted-foreground mt-1">
                {currentLevelXP}/{nextLevelXP} XP
              </div>
            </Card>

            <Card className="text-center p-6">
              <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-3xl font-bold">{xp}</div>
              <div className="text-sm text-muted-foreground">XP Total</div>
            </Card>

            <Card className="text-center p-6">
              <Globe className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <div className="text-3xl font-bold">{countriesExplored.length}</div>
              <div className="text-sm text-muted-foreground">Pays explorés</div>
            </Card>

            <Card className="text-center p-6">
              <Check className="w-8 h-8 text-purple-500 mx-auto mb-2" />
              <div className="text-3xl font-bold">
                {quizHistory.reduce((sum, h) => sum + h.score, 0)}/
                {quizHistory.reduce((sum, h) => sum + h.total, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Quiz réussis</div>
            </Card>
          </motion.div>

          <motion.div variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {BADGES.map((badge) => {
              const isEarned = earnedBadges.includes(badge.key);
              return (
                <motion.div key={badge.key} variants={scaleIn}>
                  <Card
                    className={`text-center p-4 transition-all duration-300 ${
                      isEarned ? 'hover:shadow-lg border-2' : 'opacity-60 grayscale'
                    }`}
                    style={isEarned ? { borderColor: badge.color + '60' } : {}}
                  >
                    <div className="text-4xl mb-3">{badge.icon}</div>
                    <h3 className="font-display text-sm mb-1">{badge.title}</h3>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                    {isEarned && (
                      <Badge
                        className="mt-2 text-xs"
                        style={{ backgroundColor: badge.color + '20', color: badge.color }}
                      >
                        <Check className="w-3 h-3 mr-1" /> Débloqué
                      </Badge>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {completedPaths.length > 0 && (
            <motion.div variants={fadeInUp} className="mt-12">
              <h3 className="text-xl font-display mb-4 flex items-center gap-2">
                <ScrollText className="w-5 h-5" />
                Parcours terminés ({completedPaths.length}/{THEMATIC_PATHS.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {THEMATIC_PATHS.map((path) => (
                  <Badge
                    key={path.id}
                    className={`text-sm py-1 px-3 ${completedPaths.includes(path.id) ? '' : 'opacity-40'}`}
                    style={completedPaths.includes(path.id) ? { backgroundColor: path.color + '20', color: path.color } : {}}
                  >
                    {path.icon} {path.title}
                    {completedPaths.includes(path.id) && <Check className="w-3 h-3 ml-1" />}
                  </Badge>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
