import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { NAV_LINKS } from '../data/schoolData';
import { SchoolLogo } from './SchoolLogo';

export function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'glass-nav border-b border-[#102A43]/10'
          : 'bg-gradient-to-b from-[#071B33]/80 via-[#071B33]/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-[68px] lg:h-[82px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <SchoolLogo variant={scrolled ? 'dark' : 'light'} />

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-7 font-nav text-[14.5px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 transition-colors duration-300 ${
                  scrolled
                    ? isActive
                      ? 'text-[#102A43] font-semibold'
                      : 'text-[#64748B] hover:text-[#102A43]'
                    : isActive
                      ? 'text-[#D4AF37] font-semibold'
                      : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#D4AF37]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#admissions"
            className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-nav text-[14px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              scrolled
                ? 'bg-[#102A43] text-white shadow-md shadow-[#102A43]/20 hover:bg-[#071B33]'
                : 'bg-[#D4AF37] text-[#071B33] shadow-lg shadow-[#D4AF37]/25 hover:bg-[#E8CC6B]'
            }`}
          >
            <span>Apply for Admission</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 ${
              scrolled
                ? 'text-[#102A43] hover:bg-[#102A43]/10'
                : 'text-white hover:bg-white/15'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-t border-[#102A43]/10 bg-white/95 backdrop-blur-xl shadow-2xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col px-6 py-6 space-y-1.5"
            >
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.25 }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 font-nav text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF2FF] text-[#102A43] font-semibold'
                        : 'text-[#172B4D] hover:bg-[#F7F9FC]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    )}
                  </motion.a>
                );
              })}

              <div className="pt-4">
                <a
                  href="#admissions"
                  onClick={handleLinkClick}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#102A43] px-6 py-3.5 font-nav text-[15px] font-semibold text-white shadow-md hover:bg-[#071B33]"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
