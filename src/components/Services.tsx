/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { servicesData } from '../data';
import { ServiceCard } from '../types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null);

  // Helper to resolve Lucide Icon dynamically
  const renderIcon = (iconName: string, size = 20) => {
    const IconComponent = (Icons as any)[iconName] || Icons.HelpCircle;
    return <IconComponent size={size} />;
  };

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-matte-black transition-colors duration-300">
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
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3"
          >
            Featured Services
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
            We capture raw, organic moments crafted with beautiful cinematic compositions, masterfully utilizing light and shade.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-white/60 dark:bg-white/[0.03] backdrop-blur-md rounded-2xl overflow-hidden shadow-lg transition-all duration-300 border border-black/10 dark:border-white/10 flex flex-col group hover:border-gold/50 hover:shadow-xl"
            >
              {/* Image with zoom on hover */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                
                {/* Floating Category Icon */}
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-matte-black/60 dark:bg-black/60 backdrop-blur-md flex items-center justify-center text-gold border border-white/10 shadow-md">
                  {renderIcon(service.iconName, 18)}
                </div>
                
                {/* Service Title */}
                <div className="absolute bottom-4 left-4 z-20">
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                    {service.title}
                  </h3>
                </div>
              </div>

              {/* Service Description Card Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-light">
                  {service.description}
                </p>

                {/* Learn More Button */}
                <button
                  onClick={() => setSelectedService(service)}
                  className="mt-6 inline-flex items-center space-x-1 text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold-dark transition-colors self-start group/btn"
                >
                  <span>Learn More</span>
                  <Icons.ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Learn More Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-2xl bg-white dark:bg-matte-black/95 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/15 z-10"
            >
              {/* Close Icon */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-all flex items-center justify-center border border-white/20"
                aria-label="Close modal"
              >
                <Icons.X size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Photo Header */}
                <div className="relative h-48 md:h-full min-h-[250px]">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 md:bg-gradient-to-r md:from-transparent md:to-black/80 z-10" />
                  <div className="absolute bottom-4 left-4 md:hidden z-20">
                    <span className="text-xs uppercase tracking-widest text-gold font-semibold">Halo Signature</span>
                    <h3 className="font-serif text-2xl font-bold text-white mt-1">{selectedService.title}</h3>
                  </div>
                </div>

                {/* Technical Information & Scope */}
                <div className="p-8 flex flex-col justify-between">
                  <div className="hidden md:block">
                    <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">Halo Premium</span>
                    <h3 className="font-serif text-3xl font-bold text-gray-900 dark:text-white mt-1">
                      {selectedService.title}
                    </h3>
                  </div>

                  <div className="mt-4 md:mt-6">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-gray-400 mb-3">
                      Included Deliverables
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedService.details.map((detail, index) => (
                        <li key={index} className="flex items-start space-x-2.5 text-sm text-gray-600 dark:text-gray-300">
                          <Icons.CheckCircle size={16} className="text-gold mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
                    <span className="text-xs text-gray-400">Available globally</span>
                    <button
                      onClick={() => {
                        setSelectedService(null);
                        const el = document.querySelector('#book');
                        if (el) {
                          window.scrollTo({
                            top: (el as HTMLElement).offsetTop - 80,
                            behavior: 'smooth'
                          });
                        }
                      }}
                      className="px-5 py-2.5 rounded-full bg-gold hover:bg-gold-dark text-black text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                    >
                      Inquire / Book
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
