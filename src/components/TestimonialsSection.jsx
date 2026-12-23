import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { TESTIMONIALS } from '../data/schoolData';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <span className="inline-block font-nav text-[12px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
            Parent Voices
          </span>
          <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
            What Parents Say
          </h2>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#102A43]/12 bg-[#F7F9FC] px-4 py-1.5">
            <Info className="h-3.5 w-3.5 text-[#1D4ED8]" />
            <span className="font-nav text-[12px] font-medium text-[#64748B]">
              Demonstration Content — Placeholder testimonials until actual parent
              reviews are supplied
            </span>
          </div>
        </motion.div>

        {/* Desktop 3-Card Carousel Highlight Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-[22px] border p-7 sm:p-8 transition-all duration-500 ${
                  isHighlighted
                    ? 'border-[#D4AF37]/60 bg-[#071B33] text-white shadow-2xl shadow-[#102A43]/20 lg:-translate-y-2'
                    : 'border-[#102A43]/10 bg-[#F7F9FC] text-[#172B4D] shadow-sm hover:border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  {/* Star Rating */}
                  <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                    {Array.from({ length: item.rating }).map((_, sIdx) => (
                      <Star
                        key={sIdx}
                        className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]"
                      />
                    ))}
                  </div>
                  <Quote
                    className={`h-7 w-7 ${
                      isHighlighted ? 'text-[#D4AF37]/40' : 'text-[#102A43]/15'
                    }`}
                  />
                </div>

                <p
                  className={`mt-6 font-body text-[15px] leading-relaxed ${
                    isHighlighted ? 'text-white/90' : 'text-[#64748B]'
                  }`}
                >
                  &ldquo;{item.quote}&rdquo;
                </p>

                {/* Parent Profile Placeholder */}
                <div className="mt-8 flex items-center gap-3.5 border-t pt-5 border-current/10">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-[16px] font-bold ${
                      isHighlighted
                        ? 'bg-[#D4AF37] text-[#071B33]'
                        : 'bg-[#102A43] text-white'
                    }`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p
                      className={`font-heading text-[16px] font-bold ${
                        isHighlighted ? 'text-white' : 'text-[#102A43]'
                      }`}
                    >
                      {item.parentName}
                    </p>
                    <p
                      className={`font-nav text-[12.5px] ${
                        isHighlighted ? 'text-[#E8CC6B]' : 'text-[#64748B]'
                      }`}
                    >
                      {item.studentClass}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102A43]/15 bg-white text-[#102A43] transition hover:border-[#D4AF37] hover:bg-[#F7F9FC]"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#D4AF37]'
                    : 'w-2.5 bg-[#102A43]/20 hover:bg-[#102A43]/40'
                }`}
                aria-label={`Select testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#102A43]/15 bg-white text-[#102A43] transition hover:border-[#D4AF37] hover:bg-[#F7F9FC]"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
