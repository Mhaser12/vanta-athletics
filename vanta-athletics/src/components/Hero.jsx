import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const HERO_METRICS = [
  { value: '500+', label: 'ACTIVE MEMBERS' },
  { value: '15+', label: 'EXPERT COACHES' },
  { value: '10+', label: 'YEARS OF EXPERIENCE' },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen w-full bg-[#101010] pt-20 flex flex-col justify-between overflow-hidden border-b border-[#303030]"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=85"
          alt="Athlete performing heavy barbell strength training inside VANTA dark gym"
          width="2000"
          height="1333"
          fetchPriority="high"
          style={{ y: parallaxY }}
          initial={{ scale: 1.08, opacity: 0.35 }}
          animate={{ scale: 1.02, opacity: 0.78 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover object-[76%_24%] sm:object-[72%_20%] contrast-[1.14] brightness-[0.82]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #101010 0%, rgba(16,16,16,0.94) 40%, rgba(16,16,16,0.42) 76%, rgba(16,16,16,0.72) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,16,16,0.6) 0%, rgba(16,16,16,0) 32%, #101010 100%)',
          }}
        />
      </div>

      <div className="relative z-10 vanta-container w-full flex-1 flex flex-col justify-center py-14 sm:py-20 lg:py-24">
        <div className="max-w-[740px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-5 sm:mb-7"
          >
            <span className="w-1.5 h-1.5 bg-[#C5F443]" />
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#C5F443]">
              THE NEW STANDARD OF STRENGTH
            </span>
          </motion.div>

          <h1
            className="font-bold uppercase tracking-[-0.035em] text-[#F5F5F2] leading-[0.93]"
            style={{ fontSize: 'clamp(44px, 7.2vw, 104px)' }}
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.68, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                BUILT
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.68, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[#C5F443]"
              >
                DIFFERENT.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.68, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                TRAIN STRONGER.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-7 max-w-[520px] text-[#A0A0A0] leading-[1.7]"
            style={{ fontSize: 'clamp(15px, 1.1vw, 16.5px)' }}
          >
            More than a gym. A space built for those who demand more from themselves. Train with purpose, push your limits and become stronger every day.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
          >
            <Button variant="primary" href="#onboarding" icon={ArrowRight}>
              START YOUR JOURNEY
            </Button>
            <Button variant="secondary" href="#programs">
              EXPLORE PROGRAMS
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 border-t border-[#303030] bg-[#101010]/90 backdrop-blur-md"
      >
        <div className="vanta-container py-5 sm:py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x sm:divide-[#303030]">
            {HERO_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className={`flex items-baseline gap-3.5 ${
                  index === 0 ? 'sm:pr-8' : index === 1 ? 'sm:px-8' : 'sm:pl-8'
                }`}
              >
                <span className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F5F2]">
                  {metric.value}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
