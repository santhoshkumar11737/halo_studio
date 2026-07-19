/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Check, ShieldCheck, Zap, Award, Flame } from 'lucide-react';
import { pricingPackages } from '../data';
import { PricingPackage } from '../types';

interface PackagesProps {
  onSelectPackage: (pkgId: string) => void;
}

export default function Packages({ onSelectPackage }: PackagesProps) {
  return (
    <section id="packages" className="py-24 bg-gray-50 dark:bg-matte-black transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold"
          >
            Clear Investments
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3"
          >
            Premium Investment Packages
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
            Tailored pricing models constructed for ultimate clarity and elite quality. Select a bundle to secure your high-fidelity photography session.
          </motion.p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPackages.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 border ${
                pkg.isHighlighted
                  ? 'bg-[#F5F5F5] dark:bg-white text-black border-gold shadow-2xl scale-105 z-10'
                  : 'bg-white/40 dark:bg-white/[0.03] backdrop-blur-md text-gray-900 dark:text-white border-black/10 dark:border-white/10 shadow-md hover:border-gold/50'
              }`}
            >
              {/* Highlight Badge */}
              {pkg.isHighlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-black font-sans font-bold text-[10px] uppercase tracking-[0.2em] px-4 py-1.5 rounded-full flex items-center space-x-1 shadow-lg">
                  <Flame size={12} className="animate-pulse" />
                  <span>Most Recommended</span>
                </div>
              )}

              {/* Package Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-serif text-2xl font-bold tracking-wide">{pkg.name}</h3>
                  {pkg.id === 'basic' && <Zap size={20} className={pkg.isHighlighted ? 'text-gray-600' : 'text-gray-400'} />}
                  {pkg.id === 'premium' && <Award size={20} className="text-gold" />}
                  {pkg.id === 'luxury' && <ShieldCheck size={20} className="text-gold-dark" />}
                </div>

                {/* Pricing & Deliverables summary */}
                <div className={`flex items-baseline mb-6 border-b pb-6 ${pkg.isHighlighted ? 'border-black/10' : 'border-gray-100 dark:border-white/10'}`}>
                  <span className="text-4xl sm:text-5xl font-serif font-bold text-gold">{pkg.price}</span>
                  <span className={`text-xs ml-2 uppercase tracking-widest ${pkg.isHighlighted ? 'text-gray-500' : 'text-gray-400'}`}>
                    Flat Fee
                  </span>
                </div>

                {/* Core Parameters Row tags */}
                <div className="flex flex-wrap gap-2.5 mb-6">
                  <span className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${
                    pkg.isHighlighted ? 'bg-black/10 text-black' : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300'
                  }`}>
                    {pkg.hours} Hours Coverage
                  </span>
                  <span className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold ${
                    pkg.isHighlighted ? 'bg-black/10 text-black' : 'bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300'
                  }`}>
                    {pkg.photos}
                  </span>
                  {pkg.drone && (
                    <span className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold bg-gold/10 text-gold border border-gold/25">
                      Drone Included
                    </span>
                  )}
                  {pkg.album && (
                    <span className="text-[10px] uppercase tracking-wider px-3 py-1 rounded-full font-semibold bg-gold/10 text-gold border border-gold/25">
                      Heirloom Album
                    </span>
                  )}
                </div>

                {/* Full Features list */}
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-3 text-sm">
                      <div className="mt-0.5 w-4 h-4 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                        <Check size={10} className="stroke-[3]" />
                      </div>
                      <span className={pkg.isHighlighted ? 'text-gray-800 font-light' : 'text-gray-600 dark:text-gray-300 font-light'}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking CTA button */}
              <button
                onClick={() => onSelectPackage(pkg.id)}
                className={`w-full py-4 px-6 rounded-2xl text-xs uppercase tracking-widest font-bold transition-all duration-300 ${
                  pkg.isHighlighted
                    ? 'bg-gold hover:bg-gold-dark text-black shadow-lg shadow-gold/20'
                    : 'bg-matte-black hover:bg-gold hover:text-black text-white dark:bg-white dark:text-black dark:hover:bg-gold dark:hover:text-black'
                }`}
              >
                Book Package Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
