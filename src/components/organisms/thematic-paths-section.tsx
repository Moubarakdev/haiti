'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Check, Eye, Lock, ArrowRight, ChevronLeft } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { THEMATIC_PATHS } from '@/lib/haiti-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { SectionHeader } from '@/components/molecules/section-header';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';
import { useToast } from '@/hooks/use-toast';

export function ThematicPathsSection() {
  const { completedPaths, viewedPaths, viewPath, completePath, earnBadge, addXP } = useAppStore();
  const { toast } = useToast();
  const [activePath, setActivePath] = useState<string | null>(null);
  const [activeModule, setActiveModule] = useState<number>(0);

  const handleExplorePath = (pathId: string) => {
    setActivePath(pathId);
    setActiveModule(0);
    viewPath(pathId);
    addXP(10);
  };

  const handleCompletePath = (pathId: string) => {
    completePath(pathId);
    const path = THEMATIC_PATHS.find((p) => p.id === pathId);
    if (path?.id === 'path3') earnBadge('revolution_expert');
    if (path?.id === 'path6') earnBadge('culture_lover');
    toast({ title: 'Parcours terminé ! +50 XP' });
  };

  const selectedPath = THEMATIC_PATHS.find((p) => p.id === activePath);

  return (
    <section id="paths" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Parcours Thématiques',
              icon: MapPin,
              className: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
            }}
            title="Explorez à votre rythme"
            description="Choisissez un parcours thématique et plongez dans un aspect spécifique de l'histoire et de la culture haïtienne."
          />

          {!activePath ? (
            <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {THEMATIC_PATHS.map((path) => {
                const isComplete = completedPaths.includes(path.id);
                const isViewed = viewedPaths.includes(path.id);
                return (
                  <motion.div key={path.id} variants={scaleIn}>
                    <Card
                      className="h-full hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
                      onClick={() => handleExplorePath(path.id)}
                    >
                      <div className="h-2" style={{ backgroundColor: path.color }} />
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <span className="text-3xl">{path.icon}</span>
                          {isComplete ? (
                            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                              <Check className="w-3 h-3 mr-1" /> Terminé
                            </Badge>
                          ) : isViewed ? (
                            <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                              <Eye className="w-3 h-3 mr-1" /> En cours
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-muted">
                              <Lock className="w-3 h-3" />
                            </Badge>
                          )}
                        </div>
                        <CardTitle className="text-xl mt-3 group-hover:text-red-600 transition-colors">
                          {path.title}
                        </CardTitle>
                        <CardDescription>{path.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {path.modules.map((mod, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm">
                              <div
                                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                                style={{
                                  backgroundColor: isComplete ? path.color : path.color + '20',
                                  color: isComplete ? 'white' : path.color,
                                }}
                              >
                                {isComplete ? <Check className="w-3 h-3" /> : i + 1}
                              </div>
                              <span className={isComplete ? 'line-through text-muted-foreground' : ''}>{mod}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-border">
                          <Button
                            variant="ghost"
                            className="w-full group-hover:text-red-600"
                            style={isComplete ? { color: path.color } : {}}
                          >
                            {isComplete ? 'Revoir le parcours' : 'Commencer'}
                            <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
              {selectedPath && (
                <>
                  <Button variant="ghost" onClick={() => setActivePath(null)} className="mb-6">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Retour aux parcours
                  </Button>

                  <Card className="overflow-hidden">
                    <div className="h-3" style={{ backgroundColor: selectedPath.color }} />
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <span className="text-5xl">{selectedPath.icon}</span>
                        <div>
                          <CardTitle className="text-2xl">{selectedPath.title}</CardTitle>
                          <CardDescription>{selectedPath.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progression</span>
                          <span className="font-medium">
                            {activeModule + 1}/{selectedPath.modules.length}
                          </span>
                        </div>
                        <Progress
                          value={((activeModule + 1) / selectedPath.modules.length) * 100}
                          className="h-2"
                          style={{ '--progress-color': selectedPath.color } as React.CSSProperties}
                        />
                      </div>

                      <div className="bg-muted rounded-xl p-6 mb-6">
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold text-white"
                            style={{ backgroundColor: selectedPath.color }}
                          >
                            {activeModule + 1}
                          </div>
                          <h3 className="text-xl font-display">{selectedPath.modules[activeModule]}</h3>
                        </div>
                        <p className="text-muted-foreground">
                          Ce module explore {selectedPath.modules[activeModule].toLowerCase()} dans le contexte
                          du parcours &laquo; {selectedPath.title} &raquo;. L&apos;IA peut vous en raconter
                          plus — utilisez la narration ci-dessus pour approfondir ce sujet !
                        </p>
                      </div>

                      <div className="rounded-xl overflow-hidden mb-6">
                        <img
                          src="/images/revolution.png"
                          alt="Illustration historique"
                          className="w-full h-48 sm:h-64 object-cover"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <Button
                          variant="outline"
                          onClick={() => setActiveModule(Math.max(0, activeModule - 1))}
                          disabled={activeModule === 0}
                        >
                          <ChevronLeft className="w-4 h-4 mr-1" />
                          Précédent
                        </Button>

                        {activeModule < selectedPath.modules.length - 1 ? (
                          <Button
                            onClick={() => setActiveModule(activeModule + 1)}
                            style={{ backgroundColor: selectedPath.color, borderColor: selectedPath.color }}
                            className="text-white"
                          >
                            Suivant
                            <ArrowRight className="w-4 h-4 ml-1" />
                          </Button>
                        ) : (
                          <Button
                            onClick={() => {
                              handleCompletePath(selectedPath.id);
                              setActivePath(null);
                            }}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Terminer le parcours
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
