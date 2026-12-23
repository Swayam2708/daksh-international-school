import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { ACADEMIC_PROGRAMS } from '../data/schoolData';
import { Tilt3DCard } from './Tilt3DCard';

export function AcademicPrograms() {
  const [selectedProgram, setSelectedProgram] = useState(null);

  return (
    <section
      id="academics"
      className="bg-[#F7F9FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-block font-nav text-[12px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
              Academic Pathways
            </span>
            <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
              Learning for Every Stage
            </h2>
          </div>
          <p className="max-w-md font-body text-[15px] sm:text-[16px] leading-relaxed text-[#64748B]">
            Structured, progressive stages that nurture curiosity in early years
            and build scholarly mastery through senior secondary graduation.
          </p>
        </motion.div>

        {/* Three Large Program Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {ACADEMIC_PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Tilt3DCard maxTilt={7} scaleOnHover={1.015} glareOpacity={0.2}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[22px] glass-card transition-all duration-300 hover:shadow-[0_24px_55px_rgba(16,42,67,0.14)]">
                  {/* Image with Hover Zoom */}
                  <div className="relative h-64 sm:h-72 overflow-hidden bg-[#102A43]/5">
                    <img
                      src={program.image}
                      alt={program.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/65 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-5 inline-flex items-center rounded-full border border-[#D4AF37]/50 bg-[#071B33]/70 px-3.5 py-1 font-nav text-[12px] font-semibold tracking-wider text-[#E8CC6B] backdrop-blur-md">
                      {program.stage}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <h3 className="font-heading text-[24px] sm:text-[26px] font-bold text-[#102A43]">
                        {program.title}
                      </h3>
                      <p className="mt-3 font-body text-[15px] leading-relaxed text-[#64748B]">
                        {program.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#102A43]/10">
                      <button
                        type="button"
                        onClick={() => setSelectedProgram(program)}
                        className="group/btn inline-flex items-center gap-2 font-nav text-[14.5px] font-semibold text-[#102A43] transition-colors hover:text-[#1D4ED8]"
                      >
                        <span>Explore Program</span>
                        <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B33]/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl overflow-hidden rounded-[24px] bg-white shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="program-modal-title"
            >
              <div className="relative h-52 w-full">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B33]/85 via-[#071B33]/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#102A43] shadow-md transition hover:bg-white"
                  aria-label="Close program details"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="font-nav text-[12px] font-semibold tracking-wider text-[#D4AF37] uppercase">
                    {selectedProgram.stage}
                  </span>
                  <h3
                    id="program-modal-title"
                    className="font-heading text-[28px] font-bold text-white"
                  >
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-7">
                <p className="font-body text-[15.5px] leading-relaxed text-[#64748B]">
                  {selectedProgram.description}
                </p>

                <h4 className="mt-6 font-nav text-[13px] font-semibold tracking-wider text-[#102A43] uppercase">
                  Key Program Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProgram.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-body text-[14.5px] text-[#172B4D]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(null)}
                    className="rounded-full px-5 py-2.5 font-nav text-[14px] font-medium text-[#64748B] hover:bg-[#F7F9FC]"
                  >
                    Close
                  </button>
                  <a
                    href="#admissions"
                    onClick={() => setSelectedProgram(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#102A43] px-6 py-2.5 font-nav text-[14px] font-semibold text-white hover:bg-[#071B33]"
                  >
                    <span>Enquire for {selectedProgram.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
