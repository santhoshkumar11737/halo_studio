/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Camera, Calendar, Award, Heart } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years of Experience', value: '12+', icon: <Calendar className="text-gold" size={20} /> },
    { label: 'Exquisite Projects', value: '450+', icon: <Camera className="text-gold" size={20} /> },
    { label: 'Happy Clients', value: '100%', icon: <Heart className="text-gold" size={20} /> },
    { label: 'Editorial Awards', value: '18', icon: <Award className="text-gold" size={20} /> }
  ];

  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-matte-black transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Photographer Big Portrait Grid (5/12 cols) */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl group border-4 border-white dark:border-matte-gray z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
                alt="Julian Vance - Fine Art Photographer"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-6 left-6 text-white z-20">
                <span className="text-[10px] uppercase tracking-widest text-gold font-bold">FOUNDER & MASTER APERTURE</span>
                <h4 className="font-serif text-2xl font-bold tracking-wide mt-1">Julian Vance</h4>
              </div>
            </motion.div>

            {/* Decorative Gold frame border offsetting behind */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold rounded-3xl z-0 pointer-events-none opacity-30" />
          </div>

          {/* Short Narrative Story and stats (7/12 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-xs uppercase tracking-[0.25em] text-gold font-semibold"
            >
              The Mind Behind Halo
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3"
            >
              Crafting Light into Legacies
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-20 h-0.5 bg-gold mt-4 origin-left"
            />

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-light space-y-4 mt-6 leading-relaxed"
            >
              <p>
                As a fine-art and documentary photographer with over a decade of international experience, my philosophy centers on finding high-end, unscripted human interactions and bathing them in stunning ambient light.
              </p>
              <p>
                Halo Studio was founded to break the boundary of standard formulaic wedding photography. We blend editorial elegance, cinematic frame alignments, and organic emotion to produce legacy visual chronicles that hold their splendor for generations.
              </p>
              <p className="font-serif italic text-gold text-base sm:text-lg pt-2">
                "We do not merely take photographs. We curate legacies."
              </p>
            </motion.div>

            {/* Milestone Animated Statistics counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="p-5 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md rounded-2xl border border-black/10 dark:border-white/10 flex flex-col items-center text-center transition-all duration-300 hover:border-gold/50 hover:shadow-lg dark:hover:shadow-black/50"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mb-3">
                    {stat.icon}
                  </div>
                  <span className="font-serif text-2xl font-black text-gold dark:text-gold tracking-wide">
                    {stat.value}
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.15em] text-gray-500 dark:text-gray-400 mt-1 font-semibold">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
