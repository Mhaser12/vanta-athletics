import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Button from './Button';

export const NAV_ITEMS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Programs', href: '#programs', id: 'programs' },
  { label: 'Transformations', href: '#transformations', id: 'transformations' },
  { label: 'Membership', href: '#membership', id: 'membership' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ activeNav, setActiveNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (label) => {
    setActiveNav(label);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#101010]/95 backdrop-blur-md border-[#303030]'
            : 'bg-[#101010]/50 backdrop-blur-sm border-[#303030]/60'
        }`}
      >
        <div className="vanta-container h-20 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => handleNavClick('Home')}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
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

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.label;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleNavClick(item.label)}
                  className="relative py-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 group focus-visible:outline-none focus-visible:text-[#C5F443]"
                >
                  <span
                    className={
                      isActive
                        ? 'text-[#F5F5F2]'
                        : 'text-[#A0A0A0] group-hover:text-[#F5F5F2]'
                    }
                  >
                    {item.label}
                  </span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#C5F443] transition-all duration-250 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button
                variant="nav"
                href="#membership"
                onClick={() => handleNavClick('Membership')}
                icon={ArrowUpRight}
              >
                JOIN NOW
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden w-10 h-10 border border-[#303030] bg-[#181818] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 pt-20 bg-[#101010] lg:hidden flex flex-col justify-between border-b border-[#303030]"
          >
            <nav
              aria-label="Mobile Navigation Links"
              className="px-6 py-6 flex flex-col divide-y divide-[#303030] overflow-y-auto"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeNav === item.label;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => handleNavClick(item.label)}
                    className="py-4 flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-[11px] font-mono text-[#A0A0A0]">
                        0{idx + 1}
                      </span>
                      <span
                        className={`text-xl font-bold uppercase tracking-[0.06em] transition-colors ${
                          isActive
                            ? 'text-[#C5F443]'
                            : 'text-[#F5F5F2] group-hover:text-[#C5F443]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-[#A0A0A0] group-hover:text-[#C5F443]" />
                  </a>
                );
              })}
            </nav>

            <div className="p-6 border-t border-[#303030] bg-[#181818]">
              <Button
                variant="primary"
                href="#membership"
                fullWidth
                icon={ArrowUpRight}
                onClick={() => handleNavClick('Membership')}
              >
                JOIN NOW
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
