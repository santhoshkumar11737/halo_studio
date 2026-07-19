/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Camera, Sparkles } from 'lucide-react';

// Import modular sub-components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Packages from './components/Packages';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(true); // Default to gorgeous dark mode for cinema feel
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState('');
  const [isPreloading, setIsPreloading] = useState(true);

  // Synchronize body classes with dark mode state
  useEffect(() => {
    const root = window.document.body;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Back to top appearance coordinator
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Preloader timeout (1.5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPreloading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Smooth scroll handler with offset for sticky navbar
  const handleScrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const offset = 80;
      const targetPosition = (el as HTMLElement).offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleSelectPackageFromCard = (pkgId: string) => {
    setSelectedPackageId(pkgId);
    handleScrollTo('#book');
  };

  return (
    <div className="relative text-gray-900 dark:text-gray-100 transition-colors duration-300 min-h-screen">
      
      {/* 1. Cinematic Studio Splash Preloader */}
      <AnimatePresence>
        {isPreloading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 bg-matte-black z-[100] flex flex-col items-center justify-center text-white"
            id="global-preloader"
          >
            <div className="text-center space-y-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: [1, 1.1, 1], opacity: 1 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center text-gold mx-auto"
              >
                <Camera size={28} className="animate-pulse" />
              </motion.div>
              
              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-1.5"
              >
                <h1 className="font-serif text-3xl font-bold tracking-widest text-white">
                  HALO<span className="text-gold">.</span>
                </h1>
                <span className="text-[10px] font-sans font-light tracking-[0.3em] uppercase text-gray-400 block">
                  Fine Art Photography Studio
                </span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Primary Navigation */}
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenBooking={() => handleScrollTo('#book')}
      />

      {/* 3. Hero Section (Full-screen background & CTAs) */}
      <Hero onOpenBooking={() => handleScrollTo('#book')} />

      {/* 4. About Photographer Introduction */}
      <About />

      {/* 5. Featured Services (6 service cards + interactive dialogs) */}
      <Services />

      {/* 6. Portfolio Masonry Gallery */}
      <Portfolio />

      {/* 7. Investment Packages */}
      <Packages onSelectPackage={handleSelectPackageFromCard} />

      {/* 8. Book Appointment Multi-step Wizard */}
      <BookingForm
        selectedPackageId={selectedPackageId}
        setSelectedPackageId={setSelectedPackageId}
      />

      {/* 9. Client Testimonials (Auto-sliding carousel) */}
      <Testimonials />

      {/* 10. Coordinates, Map and Consult Form */}
      <Contact />

      {/* 11. Quick Links Copyright Footer */}
      <Footer />

      {/* 12. Floating Back To Top Coordinator Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gold hover:bg-gold-dark text-black flex items-center justify-center shadow-lg hover:shadow-gold/25 transition-all focus:outline-none"
            aria-label="Back to top"
            id="floating-back-to-top"
          >
            <ArrowUp size={22} className="stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
