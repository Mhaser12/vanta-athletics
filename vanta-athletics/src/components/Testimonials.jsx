import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    id: '01',
    name: 'Alex Morgan',
    category: 'Performance Member',
    review:
      "The coaching, atmosphere and training structure make every session worthwhile. I've never been more consistent.",
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85',
    alt: 'Demonstration portrait for member Alex Morgan',
  },
  {
    id: '02',
    name: 'Olivia James',
    category: 'Elite Member',
    review:
      'The trainers understand your goals and push you in the right direction. The entire experience feels professional.',
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85',
    alt: 'Demonstration portrait for member Olivia James',
  },
  {
    id: '03',
    name: 'Ethan Wilson',
    category: 'Starter Member',
    review:
      'I joined as a complete beginner. The environment made it easy to get started and stay motivated.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85',
    alt: 'Demonstration portrait for member Ethan Wilson',
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === 0 ? TESTIMONIALS_DATA.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) =>
      prev === TESTIMONIALS_DATA.length - 1 ? 0 : prev + 1
    );
  };

  const handleSelect = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  const current = TESTIMONIALS_DATA[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#181818] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-16"
        >
          <div className="max-w-[760px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                05 / THE VANTA COMMUNITY
              </span>
            </div>

            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
            >
              DON&apos;T TAKE OUR WORD FOR IT.
            </h2>

            <p className="mt-4 max-w-[560px] text-[#A0A0A0] leading-[1.7] text-[15.5px]">
              Real experiences from people who made the decision to take their fitness seriously.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-12 h-12 border border-[#303030] bg-[#101010] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-12 h-12 border border-[#303030] bg-[#101010] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Member Testimonials"
          className="bg-[#101010] border border-[#303030] overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -28 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) handleNext();
                if (info.offset.x > 55) handlePrev();
              }}
              className="grid grid-cols-1 lg:grid-cols-12 cursor-grab active:cursor-grabbing"
            >
              <div className="lg:col-span-4 relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px] bg-[#202020] border-b lg:border-b-0 lg:border-r border-[#303030] overflow-hidden">
                <img
                  src={current.image}
                  alt={current.alt}
                  width="600"
                  height="600"
                  loading="lazy"
                  className="w-full h-full object-cover object-center contrast-[1.06] brightness-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/80 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 bg-[#101010]/90 border border-[#303030] px-3 py-1">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5F443]">
                    REVIEW {current.id} / 03
                  </span>
                </div>
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-7">
                    <div
                      className="flex items-center gap-1.5 text-[#C5F443]"
                      aria-label="5 out of 5 stars"
                    >
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#C5F443] text-[#C5F443]"
                        />
                      ))}
                    </div>
                    <Quote className="w-7 h-7 text-[#303030]" />
                  </div>

                  <blockquote
                    className="font-medium text-[#F5F5F2] leading-[1.35] tracking-[-0.015em]"
                    style={{ fontSize: 'clamp(21px, 2.3vw, 32px)' }}
                  >
                    “{current.review}”
                  </blockquote>
                </div>

                <div className="mt-9 pt-6 border-t border-[#303030] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-lg font-bold uppercase tracking-[0.04em] text-[#F5F5F2]">
                      {current.name}
                    </p>
                    <p className="text-[12px] font-mono uppercase tracking-[0.18em] text-[#C5F443] mt-0.5">
                      {current.category}
                    </p>
                  </div>

                  <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                    DEMONSTRATION TESTIMONIAL
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {TESTIMONIALS_DATA.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`View testimonial from ${item.name}`}
                aria-pressed={isSelected}
                className={`p-4 border text-left transition-colors cursor-pointer flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F443] ${
                  isSelected
                    ? 'bg-[#202020] border-[#C5F443]'
                    : 'bg-[#101010] border-[#303030] hover:border-[#A0A0A0]/60'
                }`}
              >
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#F5F5F2]">
                    {item.name}
                  </p>
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0] mt-0.5">
                    {item.category}
                  </p>
                </div>
                <span
                  className={`h-1.5 w-8 transition-colors ${
                    isSelected ? 'bg-[#C5F443]' : 'bg-[#303030]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
