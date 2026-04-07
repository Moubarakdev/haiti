'use client';

import { BookMarked, ExternalLink } from 'lucide-react';

interface SourcesListProps {
  sources: Array<{ title: string; url: string; domain?: string }>;
}

export function SourcesList({ sources }: SourcesListProps) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="mt-4 pt-4 border-t border-border/50">
      <div className="flex items-center gap-2 mb-3">
        <BookMarked className="w-4 h-4 text-amber-600" />
        <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Sources
        </span>
      </div>
      <div className="space-y-2">
        {sources.map((source, i) => (
          <a
            key={i}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-2 group text-sm hover:text-red-600 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 mt-0.5 text-muted-foreground shrink-0 group-hover:text-red-500 transition-colors" />
            <div>
              <span className="group-hover:underline">{source.title}</span>
              {source.domain && (
                <span className="text-xs text-muted-foreground ml-2">
                  ({source.domain})
                </span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
