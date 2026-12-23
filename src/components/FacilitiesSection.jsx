import React from 'react';
import { motion } from 'framer-motion';
import { FACILITIES } from '../data/schoolData';

export function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-white py-20 sm:py-24 lg:py-28">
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
            Campus Infrastructure
          </span>
          <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
            World-Class School Facilities
          </h2>
          <p className="mt-4 font-body text-[15px] sm:text-[16.5px] leading-relaxed text-[#64748B]">
            Purpose-built spaces engineered for curiosity, safety, creativity, and
            athletic excellence across our entire campus.
          </p>
        </motion.div>

        {/* Asymmetrical Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[270px]">
          {FACILITIES.map((facility, index) => (
            <motion.article
              key={facility.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative min-h-[280px] overflow-hidden rounded-[22px] bg-[#071B33] shadow-lg ${facility.span}`}
            >
              <img
                src={facility.image}
                alt={facility.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/92 via-[#071B33]/35 to-transparent transition-opacity duration-300 group-hover:from-[#071B33]/95" />

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <span className="inline-block rounded-full border border-[#D4AF37]/40 bg-[#071B33]/75 px-3 py-1 font-nav text-[11px] font-semibold tracking-wider text-[#E8CC6B] uppercase backdrop-blur-md">
                  {facility.category}
                </span>
                <h3 className="mt-2.5 font-heading text-[24px] sm:text-[26px] font-bold text-white">
                  {facility.title}
                </h3>
                <p className="mt-1.5 max-w-md font-body text-[14px] sm:text-[14.5px] leading-relaxed text-white/80">
                  {facility.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
