import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const PRINCIPLES = [
  {
    number: '01',
    title: 'TRAIN WITH PURPOSE',
    description:
      'Every movement has a reason. Every session moves you closer to your goal.',
  },
  {
    number: '02',
    title: 'BUILT AROUND YOU',
    description:
      'Training experiences designed around your individual potential.',
  },
  {
    number: '03',
    title: 'STRONGER TOGETHER',
    description:
      'An environment where discipline, support and community come together.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#101010] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[920px] mb-14 sm:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#C5F443]" />
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
              01 / THE VANTA PHILOSOPHY
            </span>
          </div>

          <h2
            className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
            style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
          >
            STRENGTH IS EARNED.{' '}
            <span className="text-[#A0A0A0]">PROGRESS IS BUILT.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#181818] border border-[#303030] p-3.5 sm:p-4">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#303030] text-[11px] font-mono uppercase tracking-[0.2em] text-[#A0A0A0]">
                <span>VANTA // 01-A</span>
                <span className="text-[#C5F443]">PERFORMANCE LAB</span>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#202020]">
                <motion.img
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85"
                  alt="Focused athlete chalking hands before heavy deadlift session"
                  width="1400"
                  height="1750"
                  loading="lazy"
                  initial={{ scale: 1.06 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover object-center contrast-[1.08] brightness-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 bg-[#101010]/90 backdrop-blur-md border border-[#303030] px-3.5 py-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5F5F2]">
                    BUILT THROUGH DISCIPLINE.
                  </span>
                </div>
              </div>

              <div className="pt-3.5 flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A0A0A0]">
                  BUILT THROUGH DISCIPLINE.
                </p>
                <span className="text-[11px] font-mono text-[#C5F443]">
                  [EST. VANTA]
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pt-2 flex flex-col justify-between"
          >
            <div>
              <h3
                className="font-bold uppercase tracking-[-0.015em] text-[#F5F5F2] leading-[1.15]"
                style={{ fontSize: 'clamp(22px, 2vw, 27px)' }}
              >
                MORE THAN JUST A WORKOUT.
              </h3>

              <p className="mt-4 text-[#A0A0A0] leading-[1.75] text-[15.5px]">
                We believe strength goes beyond physical ability. It is built through consistency, discipline and the decision to show up every single day. At VANTA, every session has a purpose and every individual has the opportunity to become stronger.
              </p>

              <div className="mt-10 border-t border-[#303030] divide-y divide-[#303030]">
                {PRINCIPLES.map((item, idx) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="py-6 group flex items-start gap-6"
                  >
                    <span className="text-[12.5px] font-mono font-bold tracking-[0.16em] text-[#C5F443] pt-1">
                      {item.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="text-[#303030] font-light">—</span>
                        <h4 className="text-[16px] sm:text-[17px] font-bold uppercase tracking-[0.06em] text-[#F5F5F2] group-hover:text-[#C5F443] transition-colors">
                          {item.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-[15px] text-[#A0A0A0] leading-[1.65]">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <Button variant="primary" href="#about" icon={ArrowRight}>
                DISCOVER OUR APPROACH
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
