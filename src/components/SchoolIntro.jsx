import React from 'react';
import { motion } from 'framer-motion';
import { Award, Compass, Cpu, ArrowRight } from 'lucide-react';
import { INTRO_HIGHLIGHTS } from '../data/schoolData';
import { Tilt3DCard } from './Tilt3DCard';

const HIGHLIGHT_ICONS = {
  '01': Award,
  '02': Compass,
  '03': Cpu,
};

export function SchoolIntro() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F7F9FC] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Large Campus Photograph with 3D Interactive Tilt & Reveal */}
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <Tilt3DCard maxTilt={8} scaleOnHover={1.015} glareOpacity={0.22}>
              <div className="relative overflow-hidden rounded-[22px] shadow-2xl shadow-[#102A43]/15">
                <img
                  src="/images/intro-campus.jpg"
                  alt="Students collaborating at the Daksh International School courtyard"
                  loading="lazy"
                  className="h-[360px] sm:h-[460px] lg:h-[540px] w-full object-cover transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/30" />
              </div>
            </Tilt3DCard>

            {/* Subtle Architectural Floating Glass Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 glass-card rounded-2xl p-5"
            >
              <p className="font-nav text-[11px] font-semibold tracking-[0.16em] text-[#D4AF37] uppercase">
                Our Philosophy
              </p>
              <p className="mt-1 font-heading text-[19px] font-bold text-[#102A43]">
                Rooted in Values. Built for the World.
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Heading, Intro Text & Three Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="inline-block font-nav text-[12px] font-semibold tracking-[0.18em] text-[#D4AF37] uppercase">
              About Daksh International School
            </span>

            <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[46px] font-bold leading-[1.14] text-[#102A43]">
              Building Tomorrow&apos;s Leaders Today
            </h2>

            <p className="mt-5 font-body text-[15px] sm:text-[16.5px] leading-relaxed text-[#64748B]">
              At Daksh International School, education goes far beyond textbooks.
              We cultivate an inspiring academic community where critical thinking,
              creativity, ethical leadership, and global awareness come together to
              shape confident, compassionate young individuals.
            </p>

            {/* Three Feature Highlights */}
            <div className="mt-8 space-y-5">
              {INTRO_HIGHLIGHTS.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[item.number] || Award;
                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.12 }}
                    className="group flex items-start gap-4 rounded-2xl border border-[#102A43]/8 bg-white p-4 sm:p-5 shadow-sm transition-all duration-300 hover:border-[#D4AF37]/45 hover:shadow-md"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#102A43] transition-colors duration-300 group-hover:bg-[#102A43] group-hover:text-[#D4AF37]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-nav text-[12px] font-bold tracking-wider text-[#D4AF37]">
                          {item.number}.
                        </span>
                        <h3 className="font-heading text-[20px] sm:text-[22px] font-bold text-[#102A43]">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 font-body text-[14px] sm:text-[15px] leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9">
              <a
                href="#academics"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#102A43] px-7 py-3.5 font-nav text-[14.5px] font-semibold text-white shadow-lg shadow-[#102A43]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#071B33]"
              >
                <span>Learn More</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
