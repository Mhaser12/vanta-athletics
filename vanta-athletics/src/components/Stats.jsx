import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS_DATA = [
  { target: 500, suffix: '+', label: 'ACTIVE MEMBERS' },
  { target: 15, suffix: '+', label: 'CERTIFIED COACHES' },
  { target: 50, suffix: '+', label: 'WEEKLY SESSIONS' },
  { target: 95, suffix: '%', label: 'MEMBER SATISFACTION' },
];

function AnimatedCounter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let animationFrameId;
    const duration = 1400;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [inView, target]);

  return (
    <span>
      {count}
      <span className="text-[#C5F443]">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="relative w-full bg-[#181818] py-20 sm:py-28 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                02 / PROVEN METRICS
              </span>
            </div>
            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.04]"
              style={{ fontSize: 'clamp(30px, 4.2vw, 58px)' }}
            >
              THE WORK SPEAKS FOR ITSELF.
            </h2>
          </div>

          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A0A0A0]">
            MEASURED PERFORMANCE // VANTA STANDARD
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#303030] lg:divide-x lg:divide-[#303030]">
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`py-8 sm:py-10 lg:py-12 ${
                idx % 2 === 0 ? 'pr-6 border-r lg:border-r-0 border-[#303030]' : 'pl-6 sm:pl-8 lg:pl-10'
              } ${idx < 2 ? 'border-b lg:border-b-0 border-[#303030]' : ''} ${
                idx === 1 ? 'lg:pr-10' : ''
              } ${idx === 2 ? 'lg:px-10' : ''} ${idx === 3 ? 'lg:pl-10' : ''}`}
            >
              <div
                className="font-bold tracking-[-0.03em] text-[#F5F5F2] leading-none"
                style={{ fontSize: 'clamp(38px, 4.4vw, 66px)' }}
              >
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  inView={isInView}
                />
              </div>
              <p className="mt-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A0A0A0]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
