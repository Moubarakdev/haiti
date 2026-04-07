'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, ChevronRight } from 'lucide-react';
import { TIMELINE_EVENTS, CATEGORIES } from '@/lib/haiti-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionHeader } from '@/components/molecules/section-header';
import { SourcesList } from '@/components/molecules/sources-list';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export function TimelineSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const filteredEvents =
    activeCategory === 'all'
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.category === activeCategory);

  return (
    <section id="timeline" className="py-20 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Chronologie Interactive',
              icon: History,
              className: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
            }}
            title="Les grandes étapes de l'histoire"
            description="Parcourez les moments clés qui ont façonné Haïti, de la civilisation taïno à nos jours."
          />

          <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-2 mb-12">
            <Button
              variant={activeCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory('all')}
              className="rounded-full"
            >
              Tout
            </Button>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat.id}
                variant={activeCategory === cat.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(cat.id)}
                className="rounded-full"
                style={
                  activeCategory === cat.id
                    ? { backgroundColor: cat.color, borderColor: cat.color, color: 'white' }
                    : {}
                }
              >
                <span className="mr-1">{cat.icon}</span>
                {cat.label}
              </Button>
            ))}
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-0.5" />

            {filteredEvents.map((event, index) => {
              const category = CATEGORIES.find((c) => c.id === event.category);
              const isExpanded = expandedEvent === event.id;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative flex items-start mb-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div
                    className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 border-background z-10 -translate-x-2 md:-translate-x-2"
                    style={{ backgroundColor: category?.color || '#888' }}
                  />

                  <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? 'md:pr-8' : 'md:pl-8'}`}>
                    <motion.div
                      whileHover={{ y: -2 }}
                      onClick={() => setExpandedEvent(isExpanded ? null : event.id)}
                      className="cursor-pointer"
                    >
                      <Card
                        className="overflow-hidden hover:shadow-lg transition-all duration-300 border-2 hover:border-opacity-50"
                        style={{ borderColor: category?.color + '40' }}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">{event.icon}</span>
                              <div>
                                <Badge
                                  className="text-xs"
                                  style={{
                                    backgroundColor: category?.color + '20',
                                    color: category?.color,
                                    borderColor: category?.color + '40',
                                  }}
                                >
                                  {event.year}
                                </Badge>
                              </div>
                            </div>
                            <motion.div
                              animate={{ rotate: isExpanded ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronRight className="w-5 h-5 text-muted-foreground rotate-90" />
                            </motion.div>
                          </div>
                          <CardTitle className="text-lg mt-2">{event.title}</CardTitle>
                        </CardHeader>
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <CardContent className="pt-0">
                                <p className="text-muted-foreground leading-relaxed">
                                  {event.description}
                                </p>
                                <SourcesList sources={event.sources} />
                              </CardContent>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Card>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
