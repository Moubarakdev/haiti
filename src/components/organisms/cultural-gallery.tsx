'use client';

import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { SectionHeader } from '@/components/molecules/section-header';
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/animations';
import type { GalleryImage } from '@/types';

const GALLERY_IMAGES: GalleryImage[] = [
  { src: '/images/revolution.png', alt: 'La Révolution haïtienne', title: 'La Révolution' },
  { src: '/images/culture.png', alt: 'Culture haïtienne vibrante', title: 'Culture Vibrante' },
  { src: '/images/map-haiti.png', alt: "Carte historique d'Haïti", title: 'Terre de Montagnes' },
  { src: '/images/arms.png', alt: 'Symboles nationaux', title: 'Symboles Nationaux' },
];

export function CulturalGallery() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-gradient-to-b from-muted/50 to-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <SectionHeader
            badge={{
              label: 'Galerie Immersive',
              icon: Eye,
              className: 'bg-pink-500/10 text-pink-600 border-pink-500/20',
            }}
            title="Visuels d'exception"
            description="Découvrez Haïti à travers ces illustrations générées par IA, capturant l'essence de son histoire et de sa culture."
          />

          <motion.div variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div key={i} variants={scaleIn} whileHover={{ y: -4 }}>
                <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
                  <div className="relative overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-56 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                      <h3 className="text-white font-display text-lg">{img.title}</h3>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
