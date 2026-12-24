import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import Button from './Button';

const FAQ_ITEMS = [
  {
    question: 'Do I need gym experience to join?',
    answer:
      'No. Our programs accommodate beginners as well as experienced athletes.',
  },
  {
    question: 'Can I try the gym before joining?',
    answer:
      'Yes. Contact our team to arrange an introductory session.',
  },
  {
    question: 'Do you offer personal training?',
    answer:
      'Yes. Our coaches provide personalized sessions based on your fitness goals.',
  },
  {
    question: 'What should I bring to my first session?',
    answer:
      'Comfortable workout clothing, suitable training shoes and a water bottle.',
  },
  {
    question: 'Can I change my membership plan?',
    answer:
      'Membership changes can be requested through our team, subject to membership terms.',
  },
  {
    question: 'Do you provide nutrition guidance?',
    answer:
      'Nutrition guidance is available through selected membership plans.',
  },
];

export default function FAQ({ onContactTeam }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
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
                07 / GOT QUESTIONS?
              </span>
            </div>

            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.2vw, 58px)' }}
            >
              EVERYTHING YOU NEED TO KNOW.
            </h2>

            <div className="mt-9 bg-[#101010] border border-[#303030] p-7">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5F443]">
                DIRECT SUPPORT
              </span>
              <h3 className="mt-2 text-2xl font-bold uppercase tracking-[-0.01em] text-[#F5F5F2]">
                Still have questions?
              </h3>
              <p className="mt-3 text-[15px] text-[#A0A0A0] leading-[1.65]">
                Speak directly with our coaching and membership team to find the right starting point for your training.
              </p>
              <div className="mt-6">
                <Button
                  variant="primary"
                  icon={ArrowRight}
                  fullWidth
                  onClick={() =>
                    onContactTeam &&
                    onContactTeam({
                      membership: 'General Enquiry',
                      message: 'I have a question regarding coaching and memberships.',
                    })
                  }
                >
                  TALK TO OUR TEAM
                </Button>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 border-t border-[#303030]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question} className="border-b border-[#303030]">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(idx)}
                      className="w-full py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443] cursor-pointer"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-5">
                        <span className="text-[12px] font-mono text-[#C5F443] shrink-0">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-bold tracking-[-0.01em] transition-colors ${
                            isOpen
                              ? 'text-[#C5F443]'
                              : 'text-[#F5F5F2] group-hover:text-[#C5F443]'
                          }`}
                          style={{ fontSize: 'clamp(17px, 1.45vw, 20px)' }}
                        >
                          {item.question}
                        </span>
                      </div>

                      <span
                        className={`w-9 h-9 border flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'border-[#C5F443] bg-[#C5F443] text-[#101010]'
                            : 'border-[#303030] bg-[#101010] text-[#F5F5F2] group-hover:border-[#C5F443]'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-8 sm:pl-10 pr-4">
                          <p className="text-[15px] text-[#A0A0A0] leading-[1.75]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
