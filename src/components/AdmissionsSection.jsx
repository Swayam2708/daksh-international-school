import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  AlertCircle,
  Info,
} from 'lucide-react';

const INITIAL_FORM = {
  parentName: '',
  studentName: '',
  gradeApplying: '',
  mobile: '',
  email: '',
  message: '',
};

const GRADE_OPTIONS = [
  'Nursery / Kindergarten',
  'Primary (Grades I – V)',
  'Middle School (Grades VI – VIII)',
  'Senior Secondary (Grades IX – XII)',
];

export function AdmissionsSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.parentName.trim()) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (!formData.studentName.trim()) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (!formData.gradeApplying) {
      nextErrors.gradeApplying = 'Please select the class applying for.';
    }
    const cleanPhone = formData.mobile.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || cleanPhone.length < 10 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (
      !formData.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="admissions"
      className="relative overflow-hidden bg-[#071B33] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Subtle Gold Decorative Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full border border-[#D4AF37]/15 bg-[#D4AF37]/5 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-[#1D4ED8]/20 bg-[#1D4ED8]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 hidden h-24 w-24 rounded-full border border-[#D4AF37]/20 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left CTA Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
              <span className="font-nav text-[11.5px] font-semibold tracking-[0.18em] text-[#E8CC6B] uppercase">
                Admissions Open
              </span>
            </div>

            <h2 className="mt-5 font-heading text-[32px] sm:text-[40px] lg:text-[48px] font-bold leading-[1.12] text-white">
              Give Your Child the{' '}
              <span className="text-[#D4AF37] italic font-semibold">
                Best Start.
              </span>
            </h2>

            <p className="mt-5 font-body text-[15px] sm:text-[16.5px] leading-relaxed text-white/80">
              Take the first step towards a brighter future. Connect with our
              admission team today to schedule a personalized campus tour or
              counseling session.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#admission-form-card"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 font-nav text-[14.5px] font-semibold text-[#071B33] shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E8CC6B]"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-nav text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/50 hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-[#D4AF37]" />
                <span>Contact School</span>
              </a>
            </div>

            {/* Process Steps */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/12 pt-8">
              <div>
                <p className="font-heading text-[22px] font-bold text-[#D4AF37]">
                  01
                </p>
                <p className="mt-1 font-nav text-[12.5px] font-medium text-white/80">
                  Submit Enquiry
                </p>
              </div>
              <div>
                <p className="font-heading text-[22px] font-bold text-[#D4AF37]">
                  02
                </p>
                <p className="mt-1 font-nav text-[12.5px] font-medium text-white/80">
                  Campus Visit
                </p>
              </div>
              <div>
                <p className="font-heading text-[22px] font-bold text-[#D4AF37]">
                  03
                </p>
                <p className="mt-1 font-nav text-[12.5px] font-medium text-white/80">
                  Enrollment
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Admission Enquiry Form Card */}
          <motion.div
            id="admission-form-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] border border-white/12 bg-white p-6 sm:p-9 text-[#172B4D] shadow-2xl">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2FF] text-[#102A43]">
                    <CheckCircle2 className="h-9 w-9 text-[#D4AF37]" />
                  </div>
                  <h3 className="mt-5 font-heading text-[28px] font-bold text-[#102A43]">
                    Admission Enquiry Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md font-body text-[15px] leading-relaxed text-[#64748B]">
                    Thank you,{' '}
                    <span className="font-semibold text-[#102A43]">
                      {formData.parentName}
                    </span>
                    . Your enquiry for{' '}
                    <span className="font-semibold text-[#102A43]">
                      {formData.studentName}
                    </span>{' '}
                    ({formData.gradeApplying}) has been validated in this demo
                    preview.
                  </p>
                  <div className="mx-auto mt-6 flex max-w-md items-start gap-2.5 rounded-xl border border-[#1D4ED8]/20 bg-[#EAF2FF]/70 p-3.5 text-left">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <p className="font-body text-[12.5px] leading-relaxed text-[#102A43]">
                      Demo Notice: Frontend validation is active. Backend API /
                      CRM integration will be connected during final deployment.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#102A43] px-7 py-3 font-nav text-[14px] font-semibold text-white transition hover:bg-[#071B33]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#102A43]/10 pb-4">
                    <div>
                      <h3 className="font-heading text-[24px] sm:text-[26px] font-bold text-[#102A43]">
                        Admission Enquiry Form
                      </h3>
                      <p className="mt-0.5 font-body text-[13.5px] text-[#64748B]">
                        Complete the details below and our team will reach out.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#EAF2FF] px-3 py-1 font-nav text-[11px] font-semibold text-[#1D4ED8]">
                      Demo Form
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Parent Name */}
                    <div>
                      <label
                        htmlFor="parentName"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Parent Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="parentName"
                        name="parentName"
                        type="text"
                        value={formData.parentName}
                        onChange={handleChange}
                        placeholder="e.g., Rajesh Sharma"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] placeholder:text-[#64748B]/60 focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.parentName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      />
                      {errors.parentName && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.parentName}
                        </p>
                      )}
                    </div>

                    {/* Student Name */}
                    <div>
                      <label
                        htmlFor="studentName"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Student Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="studentName"
                        name="studentName"
                        type="text"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="e.g., Aarav Sharma"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] placeholder:text-[#64748B]/60 focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.studentName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      />
                      {errors.studentName && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.studentName}
                        </p>
                      )}
                    </div>

                    {/* Class Applying For */}
                    <div>
                      <label
                        htmlFor="gradeApplying"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Class Applying For <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="gradeApplying"
                        name="gradeApplying"
                        value={formData.gradeApplying}
                        onChange={handleChange}
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.gradeApplying
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      >
                        <option value="">Select Class / Stage</option>
                        {GRADE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.gradeApplying && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.gradeApplying}
                        </p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="mobile"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Mobile Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="mobile"
                        name="mobile"
                        type="tel"
                        value={formData.mobile}
                        onChange={handleChange}
                        placeholder="e.g., 9876543210"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] placeholder:text-[#64748B]/60 focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.mobile
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-[#102A43]/15 focus:border-[#102A43] focus:ring-[#D4AF37]/30'
                        }`}
                      />
                      {errors.mobile && (
                        <p className="mt-1 flex items-center gap-1 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.mobile}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="email"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g., parent@example.com"
                        className={`w-full rounded-xl border bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] placeholder:text-[#64748B]/60 focus:bg-white focus:outline-none focus:ring-2 ${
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

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="mb-1.5 block font-nav text-[13px] font-semibold text-[#102A43]"
                      >
                        Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Any specific questions about curriculum, transport, or campus tour..."
                        className="w-full rounded-xl border border-[#102A43]/15 bg-[#F7F9FC] px-4 py-3 font-body text-[14.5px] text-[#172B4D] placeholder:text-[#64748B]/60 focus:border-[#102A43] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-body text-[12px] text-[#64748B]">
                      Frontend validation enabled. Backend submission is a future
                      integration step.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#102A43] px-7 py-3.5 font-nav text-[14.5px] font-semibold text-white shadow-lg shadow-[#102A43]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#071B33]"
                    >
                      <span>Submit Enquiry</span>
                      <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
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
