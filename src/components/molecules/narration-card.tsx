'use client';

import { motion } from 'framer-motion';
import { Sparkles, Globe } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SourcesList } from '@/components/molecules/sources-list';
import type { NarrationSource } from '@/types';

interface NarrationCardProps {
  countryIcon: string;
  countryName: string;
  isGenerating: boolean;
  narration: string;
  sources: NarrationSource[];
}

export function NarrationCard({
  countryIcon,
  countryName,
  isGenerating,
  narration,
  sources,
}: NarrationCardProps) {
  return (
    <Card className="overflow-hidden border-2 border-red-200 dark:border-red-800">
      <CardHeader className="bg-gradient-to-r from-red-600 to-amber-600 text-white">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
            {countryIcon}
          </div>
          <div>
            <CardTitle className="text-xl">{countryName}</CardTitle>
            <CardDescription className="text-white/80">
              Narration IA générée pour vous
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 sm:p-8">
        {isGenerating ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-5 h-5 text-amber-500" />
              </motion.div>
              L&apos;IA raconte l&apos;histoire...
            </div>
            <div className="space-y-2">
              {[...Array(4)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0.3 }}
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                  className="h-4 bg-muted rounded-full"
                  style={{ width: `${100 - i * 10}%` }}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {narration.split('\n').filter(Boolean).map((paragraph, i) => {
              const trimmed = paragraph.trim();
              if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                return (
                  <h3
                    key={i}
                    className="text-lg font-display mt-4 mb-2 text-red-700 dark:text-red-400"
                  >
                    {trimmed.replace(/\*\*/g, '')}
                  </h3>
                );
              }
              return (
                <p key={i} className="text-foreground/90 leading-relaxed mb-3">
                  {trimmed.replace(/\*\*/g, '')}
                </p>
              );
            })}
          </div>
        )}
        {!isGenerating && sources.length > 0 && (
          <div className="mt-6 pt-4 border-t border-border/50">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-semibold text-muted-foreground">
                {sources.length} sources web en temps réel
              </span>
            </div>
            <SourcesList sources={sources} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
