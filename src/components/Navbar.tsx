/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, LogIn, Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenBooking: () => void;
}

export default function Navbar({ darkMode, setDarkMode, onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Quick link definitions
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Book Appointment', href: '#book' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple active section detector based on scroll position
      const scrollPosition = window.scrollY + 100;
      for (const link of navLinks) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href.replace('#', ''));
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of sticky navbar
      const targetPosition = (targetElement as HTMLElement).offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail && loginPassword) {
      setLoginSuccess(true);
      setTimeout(() => {
        setLoginSuccess(false);
        setShowLoginModal(false);
        setLoginEmail('');
        setLoginPassword('');
      }, 2000);
    }
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 dark:bg-matte-black/85 backdrop-blur-lg shadow-lg border-b border-black/10 dark:border-white/10 py-3'
            : 'bg-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center space-x-2 group focus:outline-none"
            >
              <span className="font-serif text-2xl font-bold tracking-widest text-black dark:text-white transition-colors">
                HALO<span className="text-gold">STUDIO</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative font-sans text-xs font-medium uppercase tracking-wider transition-colors duration-200 hover:text-gold ${
                    scrolled
                      ? activeSection === link.href.replace('#', '')
                        ? 'text-gold'
                        : 'text-gray-700 dark:text-gray-300'
                      : activeSection === link.href.replace('#', '')
                      ? 'text-gold'
                      : 'text-gray-200 hover:text-white'
                  }`}
                >
                  {link.name}
                  {activeSection === link.href.replace('#', '') && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gold"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Action Buttons & Controls */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Dark Mode Switcher */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-matte-gray transition-colors text-gray-700 dark:text-gray-200"
                aria-label="Toggle dark mode"
                id="theme-toggle-btn"
              >
                {darkMode ? <Sun size={18} className="text-gold" /> : <Moon size={18} />}
              </button>

              {/* Login Button */}
              <button
                onClick={() => setShowLoginModal(true)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-gray-300 dark:border-white/20 text-xs font-medium uppercase tracking-wider text-gray-700 dark:text-gray-200 hover:border-gold hover:text-gold dark:hover:border-gold dark:hover:text-gold transition-colors focus:outline-none"
                id="login-btn"
              >
                <LogIn size={14} />
                <span>Login</span>
              </button>

              {/* Quick Booking Call-to-Action */}
              <button
                onClick={onOpenBooking}
                className="px-5 py-2 rounded-full bg-gold hover:bg-gold-dark text-black text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-gold/20"
                id="quick-book-btn"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu & Theme Button */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-matte-gray transition-colors text-gray-700 dark:text-gray-200"
                aria-label="Toggle dark mode"
                id="mobile-theme-toggle"
              >
                {darkMode ? <Sun size={18} className="text-gold" /> : <Moon size={18} />}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-matte-gray transition-colors"
                aria-label="Toggle menu"
                id="mobile-menu-btn"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white dark:bg-matte-black border-t border-gray-100 dark:border-white/10"
              id="mobile-menu-drawer"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`block py-2 text-sm font-medium uppercase tracking-wider ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-gold border-l-2 border-gold pl-2'
                        : 'text-gray-700 dark:text-gray-300 pl-2'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-4 border-t border-gray-100 dark:border-white/10 flex flex-col space-y-3">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      setShowLoginModal(true);
                    }}
                    className="flex items-center justify-center space-x-2 py-2.5 rounded-lg border border-gray-200 dark:border-white/15 text-sm uppercase tracking-wider font-semibold text-gray-700 dark:text-gray-300"
                    id="mobile-login-btn"
                  >
                    <LogIn size={16} />
                    <span>Client Login</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full py-3 rounded-xl bg-gold hover:bg-gold-dark text-black text-center font-bold uppercase tracking-widest text-xs"
                    id="mobile-book-btn"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Client Login Modal */}
      <AnimatePresence>
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginModal(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              id="login-overlay"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-matte-dark rounded-2xl overflow-hidden p-8 shadow-2xl border border-gray-100 dark:border-white/10 z-10"
              id="login-modal-content"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowLoginModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                aria-label="Close modal"
                id="close-login-btn"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 text-gold mb-3">
                  <Lock size={22} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-gray-900 dark:text-white">
                  Client Portal
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Access your private gallery and digital downloads
                </p>
              </div>

              {loginSuccess ? (
                <div className="text-center py-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 text-green-500 mb-4 animate-bounce">
                    <ShieldCheck size={36} />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                    Access Granted
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Redirecting you to your private gallery archive...
                  </p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="client@halostudio.com"
                        className="w-full bg-gray-50 dark:bg-matte-gray border border-gray-200 dark:border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-1.5">
                      Access Passcode
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-gray-50 dark:bg-matte-gray border border-gray-200 dark:border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 cursor-pointer">
                      <input type="checkbox" className="rounded text-gold focus:ring-gold border-gray-300 dark:border-white/10" />
                      <span>Remember this device</span>
                    </label>
                    <a href="#forgot" className="text-gold hover:underline">
                      Request new passcode
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-4 flex items-center justify-center space-x-2 bg-gold hover:bg-gold-dark text-black font-semibold py-3 px-4 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-gold/20"
                    id="submit-login-btn"
                  >
                    <span>Enter Gallery</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
