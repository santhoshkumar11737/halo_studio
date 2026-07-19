/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Instagram, MessageSquare, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) {
      const offset = 80;
      const pos = (el as HTMLElement).offsetTop - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-matte-black text-white py-16 border-t border-white/10 relative">
      
      {/* Decorative Brand Top Banner Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <span className="font-serif text-3xl font-bold tracking-widest text-white">
            HALO<span className="text-gold">.</span>
            <span className="text-xs font-sans font-light tracking-[0.2em] uppercase text-gray-400 block sm:inline ml-2">
              Studio
            </span>
          </span>
          <p className="text-xs text-gray-400 mt-2 font-light">
            Editorial, fine-art & documentary portrait photography since 2014.
          </p>
        </div>

        {/* Back To Top Floating/Aesthetic button */}
        <button
          onClick={handleScrollToTop}
          className="group flex items-center space-x-2 bg-white/5 hover:bg-gold border border-white/10 hover:border-gold px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-black transition-all shadow-md focus:outline-none"
          id="back-to-top-footer"
        >
          <span>Aperture Lift</span>
          <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Column */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Philosophy</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            We operate at the nexus of luxury elegance and unscripted raw human energy. Our commissions capture depth, light, and heirloom legacies.
          </p>
          <div className="flex space-x-3 pt-2">
            <a href="https://instagram.com" className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-gold hover:bg-white/10 transition-colors">
              <Instagram size={16} />
            </a>
            <a href="https://wa.me/15551928340" className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-gold hover:bg-white/10 transition-colors">
              <MessageSquare size={16} />
            </a>
            <a href="mailto:julian@halostudio.com" className="p-2 rounded-full bg-white/5 text-gray-400 hover:text-gold hover:bg-white/10 transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Aesthetic Exploration</h4>
          <ul className="space-y-2.5 text-xs text-gray-400 font-light">
            <li>
              <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="hover:text-gold transition-colors">
                Return Home
              </a>
            </li>
            <li>
              <a href="#portfolio" onClick={(e) => handleLinkClick(e, '#portfolio')} className="hover:text-gold transition-colors">
                Studio Portfolios
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleLinkClick(e, '#services')} className="hover:text-gold transition-colors">
                Aesthetic Services
              </a>
            </li>
            <li>
              <a href="#packages" onClick={(e) => handleLinkClick(e, '#packages')} className="hover:text-gold transition-colors">
                Investment Packages
              </a>
            </li>
          </ul>
        </div>

        {/* Operations */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Operations Links</h4>
          <ul className="space-y-2.5 text-xs text-gray-400 font-light">
            <li>
              <a href="#book" onClick={(e) => handleLinkClick(e, '#book')} className="hover:text-gold transition-colors">
                Book Calendar
              </a>
            </li>
            <li>
              <a href="#reviews" onClick={(e) => handleLinkClick(e, '#reviews')} className="hover:text-gold transition-colors">
                Client Chronicles
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="hover:text-gold transition-colors">
                About Julian Vance
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')} className="hover:text-gold transition-colors">
                Coordinate Ateliers
              </a>
            </li>
          </ul>
        </div>

        {/* Studio Newsletter */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase font-bold text-gold tracking-widest">Atelier Despatches</h4>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            Subscribe to receive luxury photo briefs, destination tour schedules, and calendar opening alerts.
          </p>
          
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Halo Atelier Despatches!');
              (e.target as HTMLFormElement).reset();
            }}
            className="flex flex-col sm:flex-row gap-2"
          >
            <input
              type="email"
              required
              placeholder="vogue@vance.com"
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gold flex-grow"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-gold-dark text-black font-semibold text-[10px] uppercase tracking-widest px-4 py-2.5 rounded-xl transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer copyright section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 mt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-400">
        <div>
          <span>&copy; {new Date().getFullYear()} Halo Studio Inc. All rights reserved. </span>
          <span className="inline-flex items-center text-[10px] text-gray-600 dark:text-gray-500 ml-1.5 font-light">
            Crafted with <Heart size={10} className="text-gold mx-1 fill-gold" /> of Fine Art
          </span>
        </div>

        <div className="flex space-x-6">
          <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Our standard privacy guidelines protect all client photos with secure private cloud hosting under strict confidentiality clauses.'); }} className="hover:text-gold transition-colors">
            Privacy Policy
          </a>
          <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Terms specify standard 30% reservation deposit rules, rescheduling buffers, and commercial print release rights as described in client portals.'); }} className="hover:text-gold transition-colors">
            Terms & Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}
