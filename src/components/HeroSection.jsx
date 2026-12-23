import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { Hero3DScene } from './Hero3DScene';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] lg:min-h-screen w-full items-center overflow-hidden bg-[#071B33] pt-[68px] lg:pt-[82px]"
    >
      {/* Campus Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1920&q=85"
          alt="Daksh International School modern campus architecture and green grounds"
          className="h-full w-full object-cover object-center scale-[1.02]"
          fetchPriority="high"
        />
        {/* Subtle Dark Navy Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071B33]/92 via-[#071B33]/78 to-[#102A43]/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071B33] via-transparent to-[#071B33]/40" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:py-16">
        {/* Left Content (7 columns on desktop) */}
        <div className="lg:col-span-7 text-left">
          {/* Welcome Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/10 px-4 py-2 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span className="font-nav text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] text-[#E8CC6B] uppercase">
              WELCOME TO DAKSH INTERNATIONAL SCHOOL
            </span>
          </motion.div>

          {/* Hero Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[38px] sm:text-[52px] lg:text-[68px] xl:text-[76px] font-bold leading-[1.08] tracking-tight text-white"
          >
            Where Excellence Meets{' '}
            <span className="block sm:inline text-[#D4AF37] italic font-semibold">
              Endless Possibilities.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl font-body text-[15px] sm:text-[17px] leading-relaxed text-white/85"
          >
            Discover a learning environment that inspires curiosity, builds
            confidence, and prepares students for a brighter tomorrow.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 font-nav text-[15px] font-semibold text-[#071B33] shadow-xl shadow-[#D4AF37]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8CC6B]"
            >
              <span>Explore Our School</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#admissions"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 font-nav text-[15px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/60 hover:bg-white/18"
            >
              <span>Admission Enquiry</span>
            </a>
          </motion.div>

          {/* Subtle Institution Pillars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-white/75"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span className="font-nav text-[13px] tracking-wide">
                Global Curriculum Standards
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span className="font-nav text-[13px] tracking-wide">
                Smart Interactive Campus
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              <span className="font-nav text-[13px] tracking-wide">
                Holistic Student Mentorship
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Floating 3D Educational Composition (5 columns on desktop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
          aria-hidden="true"
        >
          <Hero3DScene />
        </motion.div>
      </div>

      {/* Scroll-Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/70 transition-colors hover:text-[#D4AF37]"
        aria-label="Scroll down to school introduction"
      >
        <span className="font-nav text-[11px] font-medium tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5 text-[#D4AF37]" />
        </motion.span>
      </motion.a>
    </section>
  );
}
