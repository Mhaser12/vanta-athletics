import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

export default function FinalCTA({ onTriggerEnquiry }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.0]);

  return (
    <section
      id="final-cta"
      ref={containerRef}
      className="relative w-full bg-[#101010] py-28 sm:py-36 lg:py-44 overflow-hidden border-b border-[#303030]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=2000&q=85"
          alt="Athlete preparing for high-intensity pull training inside dark gym"
          width="2000"
          height="1333"
          loading="lazy"
          style={{ scale: imageScale }}
          className="w-full h-full object-cover object-center contrast-[1.12] brightness-[0.72]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #101010 0%, rgba(16,16,16,0.72) 50%, #101010 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(16,16,16,0.45) 0%, rgba(16,16,16,0.92) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 vanta-container">
        <div className="max-w-[920px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="w-6 h-[1px] bg-[#C5F443]" />
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C5F443]">
              08 / YOUR NEXT CHAPTER STARTS NOW
            </span>
            <span className="w-6 h-[1px] bg-[#C5F443]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-bold uppercase tracking-[-0.03em] text-[#F5F5F2] leading-[0.96]"
            style={{ fontSize: 'clamp(40px, 6.4vw, 90px)' }}
          >
            STOP WAITING.
            <span className="block text-[#C5F443] mt-1">START BUILDING.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-[620px] mx-auto text-[#A0A0A0] leading-[1.75] text-[15.5px] sm:text-[17px]"
          >
            The strongest version of you is built one session at a time. Take the first step, challenge your limits and discover what you&apos;re capable of.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5"
          >
            <Button
              variant="primary"
              icon={ArrowRight}
              onClick={() =>
                onTriggerEnquiry &&
                onTriggerEnquiry({
                  membership: 'Free Introductory Pass',
                  message: 'Claiming a complimentary introductory training pass at VANTA Athletics.',
                })
              }
            >
              CLAIM YOUR FREE PASS
            </Button>

            <Button
              variant="secondary"
              icon={ArrowRight}
              onClick={() =>
                onTriggerEnquiry &&
                onTriggerEnquiry({
                  membership: 'General Enquiry',
                  message: 'Requesting a consultation with the VANTA Athletics coaching team.',
                })
              }
            >
              CONTACT OUR TEAM
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
