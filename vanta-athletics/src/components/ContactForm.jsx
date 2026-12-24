import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Info,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';
import Button from './Button';

export const MEMBERSHIP_OPTIONS = [
  'Starter ($39/mo)',
  'Performance ($69/mo)',
  'Elite ($119/mo)',
  'Free Introductory Pass',
  'General Enquiry',
];

export default function ContactForm({ prefillData }) {
  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    membership: 'Performance ($69/mo)',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!prefillData) return;
    setValues((prev) => ({
      ...prev,
      membership: prefillData.membership || prev.membership,
      message: prefillData.message || prev.message,
    }));
    setErrors({});
    setStatus('idle');
    setServerError('');
  }, [prefillData]);

  const validate = (formValues) => {
    const nextErrors = {};

    if (!formValues.fullName.trim() || formValues.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = formValues.phone.replace(/[^0-9]/g, '');
    if (!formValues.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }

    if (!formValues.membership) {
      nextErrors.membership = 'Please select an option.';
    }

    if (!formValues.message.trim() || formValues.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const val = e.target.value;
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === 'error') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setServerError('Please review and correct the highlighted fields below.');
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    window.setTimeout(() => {
      setStatus('success');
    }, 650);
  };

  const handleReset = () => {
    setValues({
      fullName: '',
      email: '',
      phone: '',
      membership: 'Performance ($69/mo)',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setServerError('');
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#181818] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                09 / START THE CONVERSATION
              </span>
            </div>

            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.2vw, 58px)' }}
            >
              CLAIM YOUR PASS OR ENQUIRE TODAY.
            </h2>

            <p className="mt-4 text-[15.5px] text-[#A0A0A0] leading-[1.75]">
              Select your preferred membership tier or training focus and send an enquiry directly to our coaching desk.
            </p>

            <div className="mt-9 border-t border-[#303030] divide-y divide-[#303030]">
              <div className="py-4 flex items-center gap-4">
                <Mail className="w-4 h-4 text-[#C5F443] shrink-0" />
                <span className="text-[14px] text-[#F5F5F2]">hello@vantaathletics.com</span>
              </div>
              <div className="py-4 flex items-center gap-4">
                <Phone className="w-4 h-4 text-[#C5F443] shrink-0" />
                <span className="text-[14px] text-[#F5F5F2]">+1 555 010 2040</span>
              </div>
              <div className="py-4 flex items-center gap-4">
                <MapPin className="w-4 h-4 text-[#C5F443] shrink-0" />
                <span className="text-[14px] text-[#F5F5F2]">123 Fitness Avenue, New York, NY</span>
              </div>
            </div>

            <div className="mt-7 bg-[#101010] border border-[#303030] p-4 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#C5F443] shrink-0 mt-0.5" />
              <p className="text-[12px] text-[#A0A0A0] leading-[1.6]">
                Frontend Demonstration: This enquiry form validates inputs and previews submission feedback in the browser. No live email or payment backend is connected.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 bg-[#101010] border border-[#303030] p-7 sm:p-10"
          >
            {status === 'success' ? (
              <div role="status" aria-live="polite" className="py-6 sm:py-10 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#C5F443] mx-auto mb-5" />
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5F443]">
                  FRONTEND DEMONSTRATION SUBMISSION
                </span>
                <h3 className="mt-2 text-2xl sm:text-3xl font-bold uppercase tracking-[-0.015em] text-[#F5F5F2]">
                  ENQUIRY PREVIEW RECORDED
                </h3>
                <p className="mt-4 max-w-[500px] mx-auto text-[15px] text-[#A0A0A0] leading-[1.75]">
                  Thank you, <span className="text-[#F5F5F2]">{values.fullName}</span>. Your enquiry for{' '}
                  <span className="text-[#C5F443]">{values.membership}</span> has been validated locally. Because no email backend is connected in this frontend build, no external message was dispatched.
                </p>

                <div className="mt-7 max-w-[480px] mx-auto bg-[#181818] border border-[#303030] p-4 text-left text-[12px] font-mono text-[#A0A0A0] space-y-1.5">
                  <div>NAME: {values.fullName}</div>
                  <div>EMAIL: {values.email}</div>
                  <div>PHONE: {values.phone}</div>
                  <div>PLAN: {values.membership}</div>
                </div>

                <div className="mt-8">
                  <Button variant="primary" onClick={handleReset}>
                    SUBMIT ANOTHER ENQUIRY
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#303030]">
                  <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-[#F5F5F2]">
                    MEMBERSHIP &amp; COACHING ENQUIRY
                  </span>
                  <span className="text-[11px] font-mono text-[#A0A0A0]">
                    * REQUIRED FIELDS
                  </span>
                </div>

                {status === 'error' && serverError && (
                  <div
                    role="alert"
                    className="bg-red-950/50 border border-red-500/70 p-4 flex items-center gap-3 text-[13px] text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                    >
                      FULL NAME <span className="text-[#C5F443]">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      value={values.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="Jordan Vance"
                      className={`w-full bg-[#181818] border px-4 py-3.5 text-[15px] text-[#F5F5F2] placeholder-[#A0A0A0]/40 focus:outline-none transition-colors ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#303030] focus:border-[#C5F443]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="mt-1.5 text-[12px] text-red-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                    >
                      EMAIL ADDRESS <span className="text-[#C5F443]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      value={values.email}
                      onChange={handleChange('email')}
                      placeholder="jordan@example.com"
                      className={`w-full bg-[#181818] border px-4 py-3.5 text-[15px] text-[#F5F5F2] placeholder-[#A0A0A0]/40 focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#303030] focus:border-[#C5F443]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-[12px] text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                    >
                      PHONE NUMBER <span className="text-[#C5F443]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      value={values.phone}
                      onChange={handleChange('phone')}
                      placeholder="+1 555 019 2834"
                      className={`w-full bg-[#181818] border px-4 py-3.5 text-[15px] text-[#F5F5F2] placeholder-[#A0A0A0]/40 focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-500 focus:border-red-400'
                          : 'border-[#303030] focus:border-[#C5F443]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 text-[12px] text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-membership"
                      className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                    >
                      INTERESTED MEMBERSHIP <span className="text-[#C5F443]">*</span>
                    </label>
                    <select
                      id="contact-membership"
                      name="membership"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.membership)}
                      value={values.membership}
                      onChange={handleChange('membership')}
                      className="w-full bg-[#181818] border border-[#303030] px-4 py-3.5 text-[15px] text-[#F5F5F2] focus:outline-none focus:border-[#C5F443] transition-colors"
                    >
                      {MEMBERSHIP_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#181818] text-[#F5F5F2]">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0] mb-2"
                  >
                    MESSAGE <span className="text-[#C5F443]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    value={values.message}
                    onChange={handleChange('message')}
                    placeholder="Tell us about your training goals, preferred schedule, or questions..."
                    className={`w-full bg-[#181818] border px-4 py-3.5 text-[15px] text-[#F5F5F2] placeholder-[#A0A0A0]/40 focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-red-500 focus:border-red-400'
                        : 'border-[#303030] focus:border-[#C5F443]'
                    }`}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-[12px] text-red-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                    DEMO ENQUIRY INTERFACE // NO BACKEND CONNECTED
                  </span>

                  <Button
                    type="submit"
                    variant="primary"
                    disabled={status === 'submitting'}
                    icon={status === 'submitting' ? Loader2 : ArrowRight}
                    className="w-full sm:w-auto"
                  >
                    {status === 'submitting' ? 'VALIDATING...' : 'SEND ENQUIRY'}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
