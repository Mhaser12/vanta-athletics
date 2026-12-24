import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const ONBOARDING_STEPS = [
  {
    step: 'STEP 01',
    number: '01',
    title: 'BOOK YOUR FIRST SESSION',
    description:
      'Tell us what you want to achieve and schedule your introductory consultation.',
  },
  {
    step: 'STEP 02',
    number: '02',
    title: 'GET YOUR TRAINING PLAN',
    description:
      'Our coaching team creates a structured plan based on your fitness level and goals.',
  },
  {
    step: 'STEP 03',
    number: '03',
    title: 'TRAIN, TRACK & PROGRESS',
    description:
      'Show up consistently, track your progress and become stronger every day.',
  },
];

export default function Onboarding({ onStartJourney }) {
  return (
    <section
      id="onboarding"
      className="relative w-full bg-[#101010] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-20"
        >
          <div className="max-w-[780px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                04 / YOUR JOURNEY STARTS HERE
              </span>
            </div>

            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
            >
              THREE STEPS. ONE STRONGER YOU.
            </h2>
          </div>

          <div className="shrink-0">
            <Button
              variant="primary"
              onClick={() =>
                onStartJourney &&
                onStartJourney({
                  membership: 'Free Introductory Pass',
                  message: 'Booking Step 01 — Introductory Consultation & Assessment.',
                })
              }
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              START YOUR JOURNEY
            </Button>
          </div>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[28px] left-0 right-0 h-[1px] bg-[#303030]"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-8">
            {ONBOARDING_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-10 sm:pl-12 lg:pl-0 pb-10 last:pb-0 lg:pb-0"
              >
                {idx < ONBOARDING_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-[15px] top-9 bottom-0 w-[1px] bg-[#303030]"
                  />
                )}

                <div className="lg:mb-8 flex items-center gap-3.5">
                  <div className="absolute left-0 top-1 lg:static w-8 h-8 lg:w-[56px] lg:h-[56px] bg-[#181818] border border-[#303030] flex items-center justify-center z-10">
                    <span className="text-[11px] lg:text-xs font-mono font-bold text-[#C5F443]">
                      {item.number}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5F443] bg-[#101010] lg:px-2">
                    {item.step}
                  </span>
                </div>

                <div className="mt-3 lg:mt-0 bg-[#181818] border border-[#303030] p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-[20px] font-bold uppercase tracking-[-0.015em] text-[#F5F5F2] leading-[1.2]">
                      {item.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] text-[#A0A0A0] leading-[1.7]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-[#303030] flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0]">
                    <span>PHASE 0{idx + 1}</span>
                    <span className="text-[#C5F443]">VANTA PROTOCOL</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
