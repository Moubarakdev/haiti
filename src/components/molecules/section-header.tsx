'use client';

import { type LucideIcon } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';

interface SectionHeaderProps {
  badge: {
    label: string;
    icon: LucideIcon;
    className?: string;
  };
  title: string;
  description: string;
}

export function SectionHeader({ badge, title, description }: SectionHeaderProps) {
  const Icon = badge.icon;

  return (
    <motion.div variants={fadeInUp} className="text-center mb-12">
      <Badge className={`${badge.className || ''} mb-4`}>
        <Icon className="w-3 h-3 mr-1" />
        {badge.label}
      </Badge>
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-4">
        {title}
      </h2>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        {description}
      </p>
    </motion.div>
  );
}
