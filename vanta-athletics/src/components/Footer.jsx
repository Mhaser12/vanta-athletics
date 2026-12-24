import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Instagram, Youtube, Twitter, X } from 'lucide-react';
import Button from './Button';

export const STUDIO_INFO = {
  email: 'hello@vantaathletics.com',
  phone: '+1 555 010 2040',
  phoneHref: '+15550102040',
  address: '123 Fitness Avenue, New York, NY',
  hours: [
    { days: 'Monday–Friday', time: '6 AM – 10 PM' },
    { days: 'Saturday', time: '7 AM – 8 PM' },
    { days: 'Sunday', time: '8 AM – 4 PM' },
  ],
};

const EXPLORE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Membership', href: '#membership' },
  { label: 'Contact', href: '#contact' },
];

const PROGRAM_LINKS = [
  { label: 'Strength & Conditioning', href: '#programs' },
  { label: 'Fat Loss', href: '#programs' },
  { label: 'Personal Training', href: '#programs' },
  { label: 'HIIT & Group Training', href: '#programs' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#contact', icon: Instagram },
  { label: 'YouTube', href: '#contact', icon: Youtube },
  { label: 'X (Twitter)', href: '#contact', icon: Twitter },
];

export default function Footer() {
  const [legalDoc, setLegalDoc] = useState(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-[#101010] text-[#F5F5F2]">
      <div className="vanta-container py-20 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
                aria-label="VANTA ATHLETICS Home"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:scale-105"
                >
                  <polygon points="2,4 9,4 14,19 11,25" fill="#F5F5F2" />
                  <polygon points="19,4 26,4 17,25 14,19" fill="#C5F443" />
                  <rect x="2" y="2" width="24" height="1.5" fill="#303030" />
                </svg>
                <div className="flex flex-col leading-none">
                  <span className="text-[18px] font-bold tracking-[0.2em] text-[#F5F5F2]">
                    VANTA
                  </span>
                  <span className="text-[8.5px] font-semibold tracking-[0.34em] text-[#A0A0A0] mt-1">
                    ATHLETICS
                  </span>
                </div>
              </a>

              <p className="mt-6 max-w-[320px] text-[15px] text-[#A0A0A0] leading-[1.75]">
                Built on discipline. Driven by progress. Designed for those who demand more.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 border border-[#303030] bg-[#181818] text-[#A0A0A0] hover:border-[#C5F443] hover:text-[#C5F443] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#C5F443] mb-6">
              EXPLORE
            </h3>
            <ul className="space-y-3.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#A0A0A0] hover:text-[#F5F5F2] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#C5F443] mb-6">
              PROGRAMS
            </h3>
            <ul className="space-y-3.5">
              {PROGRAM_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-[#A0A0A0] hover:text-[#F5F5F2] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#C5F443] mb-6">
              GET IN TOUCH
            </h3>

            <ul className="space-y-3 text-[14px] text-[#A0A0A0]">
              <li>
                <a href={`mailto:${STUDIO_INFO.email}`} className="hover:text-[#C5F443] transition-colors">
                  {STUDIO_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${STUDIO_INFO.phoneHref}`} className="hover:text-[#C5F443] transition-colors">
                  {STUDIO_INFO.phone}
                </a>
              </li>
              <li className="text-[#F5F5F2]">{STUDIO_INFO.address}</li>
            </ul>

            <div className="mt-7 pt-6 border-t border-[#303030]">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#F5F5F2] mb-3">
                OPENING HOURS (ILLUSTRATIVE)
              </p>
              <ul className="space-y-2 text-[13px] text-[#A0A0A0]">
                {STUDIO_INFO.hours.map((item) => (
                  <li key={item.days} className="flex items-center justify-between gap-4">
                    <span>{item.days}</span>
                    <span className="font-mono text-[#F5F5F2]">{item.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#303030] bg-[#181818]">
        <div className="vanta-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2 text-[12px] text-[#A0A0A0]">
            <span>© {new Date().getFullYear()} VANTA ATHLETICS.</span>
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="hover:text-[#F5F5F2] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="hover:text-[#F5F5F2] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to Top"
            className="group inline-flex items-center gap-2.5 px-4 py-2.5 border border-[#303030] bg-[#101010] text-[11px] font-bold uppercase tracking-[0.18em] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLegalDoc(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-[580px] bg-[#181818] border border-[#303030] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#303030]">
                <h3 className="text-xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F2]">
                  {legalDoc === 'privacy' ? 'PRIVACY POLICY' : 'TERMS & CONDITIONS'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalDoc(null)}
                  aria-label="Close legal notice"
                  className="p-2 border border-[#303030] bg-[#101010] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4 text-[14px] text-[#A0A0A0] leading-[1.75]">
                {legalDoc === 'privacy' ? (
                  <>
                    <p>
                      VANTA ATHLETICS respects member privacy. Any contact details entered into this demonstration interface remain solely within your browser session and are not transmitted to external servers.
                    </p>
                    <p>
                      Placeholder contact coordinates and policies shown here should be replaced with official legal documentation prior to commercial launch.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Membership tiers, session allowances, and facility hours displayed on VANTA ATHLETICS are illustrative demonstration terms.
                    </p>
                    <p>
                      Introductory consultations, plan upgrades, and personal training allocations are subject to standard studio scheduling availability.
                    </p>
                  </>
                )}
              </div>

              <div className="mt-7 pt-4 border-t border-[#303030] flex justify-end">
                <Button variant="primary" onClick={() => setLegalDoc(null)}>
                  CLOSE
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
