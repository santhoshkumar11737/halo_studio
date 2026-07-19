/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../data';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto sliding carousel interval (every 6 seconds)
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(slideTimer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-white dark:bg-matte-dark transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold animate-pulse"
          >
            Client Chronicles
          </motion.span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3">
            What Our Clients Say
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-light max-w-xl mx-auto">
            Read true accounts of exquisite fine-art captures and pristine luxury coordination experiences from around the globe.
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative bg-white/60 dark:bg-white/[0.03] backdrop-blur-md border border-black/10 dark:border-white/10 rounded-3xl p-8 sm:p-14 shadow-xl overflow-hidden min-h-[350px] flex flex-col justify-between">
          {/* Big Quote Accent mark */}
          <div className="absolute top-6 right-8 text-gold/15 select-none">
            <Quote size={120} className="stroke-[1.5]" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col md:flex-row items-center gap-8 relative z-10"
            >
              {/* Client Image with Gold border ring */}
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full p-1.5 border-2 border-gold/40 flex-shrink-0 bg-white dark:bg-matte-dark shadow-md overflow-hidden">
                <img
                  src={testimonialsData[currentIndex].image}
                  alt={testimonialsData[currentIndex].name}
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Review Text Body */}
              <div className="flex-grow text-center md:text-left">
                {/* Stars ratings */}
                <div className="flex justify-center md:justify-start space-x-1 mb-4">
                  {Array.from({ length: testimonialsData[currentIndex].rating }).map((_, i) => (
                    <Star key={i} size={16} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Review string */}
                <p className="font-sans text-base sm:text-lg text-gray-700 dark:text-gray-200 font-light italic leading-relaxed">
                  "{testimonialsData[currentIndex].review}"
                </p>

                {/* Name & Role */}
                <div className="mt-6">
                  <h4 className="font-serif text-lg font-bold text-gray-900 dark:text-white tracking-wide">
                    {testimonialsData[currentIndex].name}
                  </h4>
                  <span className="text-xs uppercase tracking-widest text-gold font-medium mt-0.5 block">
                    {testimonialsData[currentIndex].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls Row */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100 dark:border-white/5 relative z-10">
            {/* Carousel progress dots */}
            <div className="flex space-x-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === i ? 'w-6 bg-gold' : 'w-2 bg-gray-300 dark:bg-matte-gray'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Nav Arrows */}
            <div className="flex space-x-2">
              <button
                onClick={handlePrev}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-matte-gray text-gray-600 dark:text-gray-300 transition-colors"
                aria-label="Previous review"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-matte-gray text-gray-600 dark:text-gray-300 transition-colors"
                aria-label="Next review"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
