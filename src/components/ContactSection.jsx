import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/schoolData';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (!form.message.trim()) next.message = 'Please enter your message.';
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F9FC] py-20 sm:py-24 lg:py-28"
    >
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
            Get in Touch
          </span>
          <h2 className="mt-3 font-heading text-[30px] sm:text-[38px] lg:text-[48px] font-bold leading-tight text-[#102A43]">
            Contact Daksh International School
          </h2>
          <p className="mt-4 font-body text-[15px] sm:text-[16.5px] leading-relaxed text-[#64748B]">
            We welcome parents, families, and visitors to connect with our campus
            administration office.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact Placeholders + Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65 }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="space-y-4 rounded-[22px] border border-[#102A43]/8 bg-white p-7 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#102A43]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-nav text-[13px] font-semibold tracking-wider text-[#102A43] uppercase">
                    Campus Address
                  </h3>
                  <p className="mt-1 font-body text-[14.5px] text-[#64748B]">
                    {CONTACT_PLACEHOLDERS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#102A43]/8 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#102A43]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-nav text-[13px] font-semibold tracking-wider text-[#102A43] uppercase">
                    Phone Number
                  </h3>
                  <p className="mt-1 font-body text-[14.5px] text-[#64748B]">
                    {CONTACT_PLACEHOLDERS.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#102A43]/8 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#102A43]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-nav text-[13px] font-semibold tracking-wider text-[#102A43] uppercase">
                    Email Address
                  </h3>
                  <p className="mt-1 font-body text-[14.5px] text-[#64748B]">
                    {CONTACT_PLACEHOLDERS.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-[#102A43]/8 pt-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#102A43]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-nav text-[13px] font-semibold tracking-wider text-[#102A43] uppercase">
                    Office Hours
                  </h3>
                  <p className="mt-1 font-body text-[14.5px] text-[#64748B]">
                    {CONTACT_PLACEHOLDERS.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="relative flex min-h-[210px] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-[#102A43]/10 bg-gradient-to-br from-[#EAF2FF] to-white p-6 text-center shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102A43] text-[#D4AF37] shadow-md">
                <MapPin className="h-6 w-6" />
              </div>
              <p className="mt-3 font-heading text-[20px] font-bold text-[#102A43]">
                Interactive Campus Map Placeholder
              </p>
              <p className="mt-1 max-w-xs font-body text-[13.5px] text-[#64748B]">
                Google Maps embed will be linked here once the official campus
                coordinates are provided.
              </p>
            </div>
          </motion.div>

          {/* Right: Contact Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="h-full rounded-[22px] border border-[#102A43]/8 bg-white p-7 sm:p-9 shadow-sm">
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2FF]">
                    <CheckCircle2 className="h-9 w-9 text-[#D4AF37]" />
                  </div>
                  <h3 className="mt-5 font-heading text-[28px] font-bold text-[#102A43]">
                    Message Validated
                  </h3>
                  <p className="mt-3 max-w-md font-body text-[15px] text-[#64748B]">
                    Thank you for reaching out,{' '}
                    <span className="font-semibold text-[#102A43]">
                      {form.name}
                    </span>
                    . Your message has been validated in this frontend demo.
                  </p>
                  <div className="mt-5 flex max-w-md items-start gap-2.5 rounded-xl border border-[#1D4ED8]/20 bg-[#EAF2FF]/70 p-3.5 text-left">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <p className="font-body text-[12.5px] text-[#102A43]">
                      Backend email/API delivery will be connected once school
                      mail endpoints are configured.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_CONTACT);
                      setSent(false);
                    }}
                    className="mt-7 rounded-full bg-[#102A43] px-7 py-3 font-nav text-[14px] font-semibold text-white hover:bg-[#071B33]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-heading text-[26px] font-bold text-[#102A43]">
                      Send a Message
                    </h3>
                    <p className="mt-1 font-body text-[14px] text-[#64748B]">
                      Have a question about academics, campus visits, or careers?
                      Write to us below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full Name"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                    >
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="e.g., Campus Tour Request"
                      className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.subject
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                    >
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can our school team assist you?"
                      className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-200'
                          : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-body text-[12px] text-[#64748B]">
                      Demo mode: validates inputs locally without backend dispatch.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#102A43] px-7 py-3.5 font-nav text-[14.5px] font-semibold text-white shadow-lg shadow-[#102A43]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#071B33]"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4 text-[#D4AF37]" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
