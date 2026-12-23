import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { SchoolLogo } from './SchoolLogo';
import { CONTACT_PLACEHOLDERS } from '../data/schoolData';

export function Footer() {
  return (
    <footer className="bg-[#071B33] text-white border-t border-[#D4AF37]/20">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <SchoolLogo variant="light" />
            <p className="mt-5 max-w-sm font-body text-[14.5px] leading-relaxed text-white/70">
              A premier international learning institution dedicated to academic
              excellence, character integrity, and future-ready global
              citizenship.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Facebook, label: 'Facebook', href: '#contact' },
                { icon: Instagram, label: 'Instagram', href: '#contact' },
                { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                { icon: Youtube, label: 'YouTube', href: '#contact' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={`${social.label} (Placeholder Link)`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#071B33]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-nav text-[13px] font-semibold tracking-[0.15em] text-[#D4AF37] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 font-body text-[14.5px] text-white/75">
              <li>
                <a href="#home" className="transition hover:text-[#D4AF37]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-[#D4AF37]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#facilities" className="transition hover:text-[#D4AF37]">
                  Facilities
                </a>
              </li>
              <li>
                <a href="#gallery" className="transition hover:text-[#D4AF37]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-[#D4AF37]">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Links */}
          <div className="lg:col-span-3">
            <h3 className="font-nav text-[13px] font-semibold tracking-[0.15em] text-[#D4AF37] uppercase">
              Academics &amp; Admissions
            </h3>
            <ul className="mt-4 space-y-2.5 font-body text-[14.5px] text-white/75">
              <li>
                <a href="#academics" className="transition hover:text-[#D4AF37]">
                  Primary Education
                </a>
              </li>
              <li>
                <a href="#academics" className="transition hover:text-[#D4AF37]">
                  Middle School
                </a>
              </li>
              <li>
                <a href="#academics" className="transition hover:text-[#D4AF37]">
                  Senior Secondary
                </a>
              </li>
              <li>
                <a href="#admissions" className="transition hover:text-[#D4AF37]">
                  Admission Process
                </a>
              </li>
              <li>
                <a href="#admissions" className="transition hover:text-[#D4AF37]">
                  Admission Enquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-nav text-[13px] font-semibold tracking-[0.15em] text-[#D4AF37] uppercase">
              Campus Contact
            </h3>
            <ul className="mt-4 space-y-3.5 font-body text-[14px] text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{CONTACT_PLACEHOLDERS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span>{CONTACT_PLACEHOLDERS.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span className="break-all">{CONTACT_PLACEHOLDERS.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center sm:flex-row sm:text-left">
          <p className="font-body text-[13.5px] text-white/65">
            &copy; 2026 Daksh International School. All Rights Reserved.
          </p>
          <p className="font-nav text-[12px] tracking-wide text-[#D4AF37]/85">
            Empowering Minds, Shaping Futures.
          </p>
        </div>
      </div>
    </footer>
  );
}
