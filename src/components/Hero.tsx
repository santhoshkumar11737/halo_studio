/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowDown, Camera, Play } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const offset = 80;
      const pos = (el as HTMLElement).offsetTop - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center text-white"
    >
      {/* Background Image with Cinematic Ken Burns Zoom effect */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=2000&q=100"
          alt="Cinematic Landscape Photography Background"
          className="w-full h-full object-cover object-center filter brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-matte-black/90 z-10" />
      </div>

      {/* Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Cinematic micro-tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="inline-flex items-center space-x-2 glass px-4 py-1.5 rounded-full mb-6"
        >
          <Camera size={14} className="text-gold" />
          <span className="text-[10px] sm:text-xs font-sans font-medium uppercase tracking-[0.2em] text-white/90">
            Fine Art Photography Studio
          </span>
        </motion.div>

        {/* Heading in Playfair Display */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight max-w-5xl text-center leading-[1.1]"
        >
          Capture Your <br className="hidden sm:inline" />
          <span className="italic font-light text-gold block mt-2">
            Forever Moments
          </span>
        </motion.h1>

        {/* Subheading in Poppins */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="font-sans text-sm sm:text-lg md:text-xl text-gray-300 max-w-2xl mt-6 font-light leading-relaxed tracking-wide text-center"
        >
          Professional Wedding, Portrait & Event Photography crafted with luxury and cinematic elegance.
        </motion.p>

        {/* CTA Buttons with responsive design and Framer Motion spring actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
        >
          {/* Book Now (Primary CTA) */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gold hover:bg-gold-dark text-black font-semibold text-xs uppercase tracking-widest transition-colors duration-300 shadow-lg shadow-gold/25 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Book Commission</span>
          </motion.button>

          {/* View Portfolio (Secondary CTA) */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleScrollTo('#portfolio')}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-semibold text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Play size={12} className="text-gold fill-gold" />
            <span>View Portfolio</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Scroll Down Arrow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 cursor-pointer text-white/60 hover:text-white transition-colors"
        onClick={() => handleScrollTo('#services')}
      >
        <span className="text-[10px] uppercase tracking-[0.25em] block mb-2 font-light">Scroll</span>
        <ArrowDown size={18} className="mx-auto text-gold" />
      </motion.div>
    </section>
  );
}
