/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, MapPin, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { portfolioData } from '../data';
import { PortfolioCategory, PortfolioItem } from '../types';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter Categories
  const categories: { label: string; value: PortfolioCategory }[] = [
    { label: 'All Work', value: 'all' },
    { label: 'Wedding', value: 'wedding' },
    { label: 'Pre-Wedding', value: 'pre-wedding' },
    { label: 'Portrait', value: 'portrait' },
    { label: 'Baby', value: 'baby' },
    { label: 'Drone', value: 'drone' },
    { label: 'Corporate', value: 'corporate' }
  ];

  // Filter the portfolio list
  const filteredData = activeFilter === 'all'
    ? portfolioData
    : portfolioData.filter(item => item.category === activeFilter);

  const openLightbox = (item: PortfolioItem) => {
    const originalIndex = portfolioData.findIndex(p => p.id === item.id);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const handlePrev = () => {
    if (lightboxIndex !== null) {
      const nextIndex = lightboxIndex === 0 ? portfolioData.length - 1 : lightboxIndex - 1;
      setLightboxIndex(nextIndex);
    }
  };

  const handleNext = () => {
    if (lightboxIndex !== null) {
      const nextIndex = lightboxIndex === portfolioData.length - 1 ? 0 : lightboxIndex + 1;
      setLightboxIndex(nextIndex);
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-matte-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold"
          >
            Visual Chronicles
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3"
          >
            Our Portfolio
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-0.5 bg-gold mx-auto mt-4 origin-center"
          />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mt-4 font-light"
          >
            A curated showcase of light, shadow, and timeless human connection. Filter by categories to explore our diverse projects.
          </motion.p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveFilter(cat.value)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-300 focus:outline-none ${
                activeFilter === cat.value
                  ? 'bg-gold text-black shadow-lg shadow-gold/20 scale-105'
                  : 'bg-white/40 dark:bg-white/[0.03] backdrop-blur-md text-gray-700 dark:text-gray-200 border border-black/10 dark:border-white/10 hover:border-gold/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid (Desktop Columns-3, Mobile columns-1) */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredData.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5 }}
                className="relative break-inside-avoid rounded-2xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-black/10 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] backdrop-blur-md"
                onClick={() => openLightbox(item)}
              >
                {/* Image element with lazy-loading */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Hover overlay with zoom effect */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10">
                  <div className="flex justify-end">
                    <span className="bg-gold/90 text-black font-sans font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  <div className="text-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 rounded-full bg-gold text-black mx-auto flex items-center justify-center shadow-lg"
                    >
                      <Eye size={20} />
                    </motion.div>
                    <span className="text-xs uppercase tracking-[0.25em] text-gold font-bold block mt-3">View Frame</span>
                  </div>

                  <div className="text-left">
                    <h4 className="font-serif text-lg font-bold text-white tracking-wide">{item.title}</h4>
                    <p className="text-xs text-gray-300 flex items-center mt-1 font-light">
                      <MapPin size={12} className="text-gold mr-1" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox / Slide Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
            {/* Overlay backdrop */}
            <div className="absolute inset-0" onClick={() => setLightboxIndex(null)} />

            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            {/* Navigation buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all"
              aria-label="Previous Image"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-gold hover:text-black transition-all"
              aria-label="Next Image"
            >
              <ChevronRight size={24} />
            </button>

            {/* Active Image Box */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl max-h-[80vh] w-full z-40 flex flex-col items-center justify-center"
            >
              <img
                src={portfolioData[lightboxIndex].image}
                alt={portfolioData[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/10 shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Image info bar */}
              <div className="mt-4 text-center text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold font-semibold">
                  {portfolioData[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-xl font-bold mt-1">
                  {portfolioData[lightboxIndex].title}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5 flex items-center justify-center">
                  <MapPin size={10} className="text-gold mr-1" />
                  <span>{portfolioData[lightboxIndex].location}</span>
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
