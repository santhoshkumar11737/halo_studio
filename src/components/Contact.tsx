/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, ArrowUpRight, MessageSquare, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Inquiry', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', subject: 'Inquiry', message: '' });
      }, 3000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-matte-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.25em] text-gold font-semibold"
          >
            Aesthetic Consultation
          </motion.span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 dark:text-white mt-3">
            Let's Create Together
          </h2>
          <div className="w-24 h-0.5 bg-gold mx-auto mt-4" />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-light max-w-xl mx-auto">
            Ready to catalog your milestones with elite craftsmanship? Reach out via our direct luxury communication desks.
          </p>
        </div>

        {/* Contact Info & Forms Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates & Social CTAs (5/12 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-white/60 dark:bg-white/[0.03] backdrop-blur-md p-8 rounded-3xl border border-black/10 dark:border-white/10 shadow-md space-y-6 flex-grow">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Studio Coordinates
              </h3>

              {/* Direct Coordinate Details */}
              <div className="space-y-5">
                <a
                  href="tel:+15551928340"
                  className="flex items-start space-x-4 group text-gray-700 dark:text-gray-300 hover:text-gold transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Hotline Desk</span>
                    <span className="text-sm sm:text-base font-medium">+1 (555) 192-8340</span>
                  </div>
                </a>

                <a
                  href="mailto:julian@halostudio.com"
                  className="flex items-start space-x-4 group text-gray-700 dark:text-gray-300 hover:text-gold transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Secure Email</span>
                    <span className="text-sm sm:text-base font-medium">julian@halostudio.com</span>
                  </div>
                </a>

                <div className="flex items-start space-x-4 text-gray-700 dark:text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-gold/10 text-gold flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">Flagship Atelier</span>
                    <span className="text-sm sm:text-base font-medium">
                      9440 Santa Monica Blvd, Beverly Hills, CA 90210
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Communication desks */}
              <div className="pt-6 border-t border-gray-200 dark:border-white/10 space-y-3">
                <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">Direct Media Channels</h4>
                
                <div className="grid grid-cols-2 gap-3">
                  {/* WhatsApp button */}
                  <a
                    href="https://wa.me/15551928340"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-green-500/10 hover:bg-green-500 text-green-500 hover:text-white transition-all text-xs font-semibold uppercase tracking-wider"
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp</span>
                  </a>

                  {/* Instagram Button */}
                  <a
                    href="https://instagram.com/halostudio_photos"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-pink-500/10 hover:bg-pink-500 text-pink-500 hover:text-white transition-all text-xs font-semibold uppercase tracking-wider"
                  >
                    <Instagram size={14} />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Google Map stylized frame container */}
            <div className="h-64 rounded-3xl overflow-hidden shadow-md border border-gray-100 dark:border-white/10 relative">
              <iframe
                title="Halo Flagship Atelier Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.7081702747377!2d-118.40348738478427!3d34.07062402384737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc0638515555%3A0xc0688941cfbfe1ab!2sBeverly%20Hills%20Atelier!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                className="w-full h-full border-0 filter dark:invert dark:grayscale"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-3 right-3 bg-matte-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-full border border-white/20 text-[9px] font-sans font-bold uppercase tracking-widest flex items-center space-x-1">
                <span>View Google Map</span>
                <ArrowUpRight size={10} className="text-gold" />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form (7/12 cols) */}
          <div className="lg:col-span-7 bg-white/60 dark:bg-white/[0.03] backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-black/10 dark:border-white/10 shadow-md flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Send Digital Message
              </h3>
              <p className="text-xs text-gray-400 mb-8 font-light">
                Fill our digital console to initiate an immediate architectural call session.
              </p>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 mb-4 border border-green-500/30">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">Aesthetic Message Logged</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 font-light max-w-sm mx-auto">
                      Your briefing parameters have been saved. Julian Vance's staff will connect with you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Lord Alexander Vance"
                          className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="alexander@vanceholdings.com"
                          className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                        />
                      </div>
                    </div>

                    {/* Subject category filter */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                        Subject / Event category
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-950 dark:text-white focus:outline-none focus:ring-1 focus:ring-gold"
                      >
                        <option value="Wedding Inquiry">Wedding Consultation</option>
                        <option value="Pre-Wedding Shoot">Destination Pre-Wedding</option>
                        <option value="Baby Shoot Session">Studio Baby Session</option>
                        <option value="Commercial Inquiry">Corporate Media Inquiries</option>
                        <option value="Special Commissions">Special Editorial commission</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                        Message Content *
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Detail your event dimensions, location, aesthetic inspirations..."
                        className="w-full bg-white dark:bg-matte-dark border border-gray-100 dark:border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-950 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-4 py-3.5 px-6 rounded-xl bg-gold hover:bg-gold-dark text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-gold/20 flex items-center justify-center space-x-2"
                    >
                      <Send size={14} />
                      <span>Transmit Message</span>
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
