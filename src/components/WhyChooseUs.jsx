import React from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Building2,
  MonitorPlay,
  Trophy,
  Users,
  Sparkles,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/schoolData';

const ICON_MAP = {
  GraduationCap,
  Building2,
  MonitorPlay,
  Trophy,
  Users,
  Sparkles,
};

export function WhyChooseUs() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-block font-nav text-[12px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
            The Daksh Advantage
          </span>
          <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
            Why Choose Us
          </h2>
          <p className="mt-4 font-body text-[15px] sm:text-[16.5px] leading-relaxed text-[#64748B]">
            Every detail of our campus, curriculum, and mentorship model is crafted
            to help each student thrive academically, socially, and personally.
          </p>
        </motion.div>

        {/* 6 Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {WHY_CHOOSE_US.map((card, index) => {
            const Icon = ICON_MAP[card.iconName] || Sparkles;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-[18px] border border-[#102A43]/8 bg-white p-[28px] shadow-[0_8px_30px_rgba(16,42,67,0.05)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.015] hover:border-[#D4AF37]/40 hover:shadow-[0_20px_45px_rgba(16,42,67,0.12)]"
              >
                {/* Top Gold Accent Bar on Hover */}
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#102A43] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#102A43] group-hover:text-[#D4AF37]">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <span className="font-heading text-[24px] font-bold text-[#102A43]/10 transition-colors duration-300 group-hover:text-[#D4AF37]/40">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-heading text-[22px] sm:text-[24px] font-bold text-[#102A43]">
                  {card.title}
                </h3>

                <p className="mt-3 font-body text-[15px] leading-relaxed text-[#64748B]">
                  {card.description}
                </p>

                <div className="mt-6 h-[2px] w-10 rounded-full bg-[#D4AF37]/40 transition-all duration-300 group-hover:w-20 group-hover:bg-[#D4AF37]" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
