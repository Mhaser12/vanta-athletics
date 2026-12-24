import React from 'react';

const MARQUEE_ITEMS = [
  'POLICE LINE // DO NOT CROSS',
  'STRENGTH',
  'CONDITIONING',
  'PERFORMANCE',
  'HIIT',
  'PERSONAL TRAINING',
  'DISCIPLINE',
];

function MarqueeTrack() {
  return (
    <div className="flex items-center shrink-0">
      {MARQUEE_ITEMS.map((item, index) => (
        <div key={`${item}-${index}`} className="flex items-center shrink-0">
          <span
            className="font-bold uppercase tracking-[0.14em] text-[#F5C518] px-6 sm:px-9 select-none drop-shadow-[0_1px_0_rgba(0,0,0,0.9)]"
            style={{ fontSize: 'clamp(16px, 2vw, 24px)' }}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 bg-[#F5C518] text-[#101010] font-black text-base sm:text-lg leading-none select-none shrink-0"
          >
            ✳
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative w-full overflow-x-clip py-7 sm:py-10 -my-5 sm:-my-6 z-20 select-none">
      <section
        aria-label="Training Disciplines Caution Ticker"
        className="marquee-wrapper relative w-[112vw] -mx-[6vw] -rotate-[2.2deg] vanta-hazard-stripes border-y-[4px] border-[#101010] py-2.5 sm:py-3 shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
      >
        <div className="bg-[#101010] border-y-[2px] border-[#F5C518] py-2.5 sm:py-3.5 overflow-hidden">
          <div className="animate-vanta-marquee">
            <MarqueeTrack />
            <MarqueeTrack />
            <MarqueeTrack />
            <MarqueeTrack />
          </div>
        </div>
      </section>
    </div>
  );
}
