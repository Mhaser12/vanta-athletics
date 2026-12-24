import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import Button from './Button';

const TRANSFORMATIONS_DATA = [
  {
    index: '01',
    name: 'Sarah Mitchell',
    program: 'Strength Transformation',
    duration: '12 Weeks',
    story:
      'I became stronger, more confident and more disciplined than I ever imagined.',
    extendedStory:
      'Starting with zero structured barbell background, Sarah committed to three weekly strength blocks under VANTA coaching. Over 12 weeks she mastered compound movement mechanics, built measurable upper- and lower-body strength, and established a consistent training routine.',
    image:
      'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=1200&q=85',
    alt: 'Demonstration athletic portrait representing member Sarah Mitchell',
  },
  {
    index: '02',
    name: 'James Carter',
    program: 'Fat Loss Journey',
    duration: '16 Weeks',
    story:
      'The structured training and consistent coaching completely changed my approach to fitness.',
    extendedStory:
      'After years of sporadic workouts, James followed a 16-week progressive conditioning and resistance program. Regular check-ins and sustainable training habits helped him improve stamina, work capacity, and body composition without burnout.',
    image:
      'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=85',
    alt: 'Demonstration athletic portrait representing member James Carter',
  },
  {
    index: '03',
    name: 'Daniel Brooks',
    program: 'Performance Training',
    duration: '10 Weeks',
    story:
      'I improved my strength, endurance and overall athletic performance.',
    extendedStory:
      'Focused on explosive speed, posterior-chain power, and anaerobic conditioning, Daniel completed a 10-week athletic block that elevated his sprint output, recovery rate, and barbell power metrics.',
    image:
      'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=1200&q=85',
    alt: 'Demonstration athletic portrait representing member Daniel Brooks',
  },
];

export default function Transformations() {
  const [activeStory, setActiveStory] = useState(null);
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section
      id="transformations"
      className="relative w-full bg-[#181818] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-18"
        >
          <div className="max-w-[800px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                03 / REAL PEOPLE. REAL PROGRESS.
              </span>
            </div>

            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
            >
              THEIR JOURNEY. THEIR STRENGTH. THEIR STORY.
            </h2>

            <p className="mt-4 max-w-[580px] text-[#A0A0A0] leading-[1.7] text-[15.5px]">
              Progress is personal. Every transformation begins with a decision to change and the discipline to keep going.
            </p>
          </div>

          <div className="shrink-0">
            <Button
              variant="secondary"
              onClick={() => setShowAllModal(true)}
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              VIEW ALL STORIES
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TRANSFORMATIONS_DATA.map((member, idx) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-[#101010] border border-[#303030] hover:border-[#C5F443]/60 transition-colors duration-250 flex flex-col justify-between"
            >
              <div>
                <div className="px-6 py-4 border-b border-[#303030] flex items-center justify-between">
                  <span className="text-2xl font-bold font-mono tracking-[-0.03em] text-[#F5F5F2]/90 group-hover:text-[#C5F443] transition-colors">
                    {member.index}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5F443] bg-[#181818] border border-[#303030] px-3 py-1">
                    {member.duration}
                  </span>
                </div>

                <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#202020]">
                  <img
                    src={member.image}
                    alt={member.alt}
                    width="1200"
                    height="1200"
                    loading="lazy"
                    className="w-full h-full object-cover object-top contrast-[1.08] brightness-[0.88] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-3 left-6 right-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A0A0A0]">
                      {member.program}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <h3 className="text-[22px] font-bold uppercase tracking-[-0.01em] text-[#F5F5F2]">
                    {member.name}
                  </h3>

                  <blockquote className="mt-3.5 text-[15px] text-[#A0A0A0] leading-[1.7] border-l-2 border-[#C5F443] pl-4">
                    “{member.story}”
                  </blockquote>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#303030]/80 flex items-center justify-between">
                <Button
                  variant="link"
                  icon={ArrowUpRight}
                  onClick={() => setActiveStory(member)}
                >
                  VIEW STORY
                </Button>
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                  DEMO CASE
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 border-t border-[#303030] pt-5">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
            * DEMONSTRATION MEMBER STORIES SHOWN FOR PREVIEW UNTIL VERIFIED MEMBER CASE STUDIES ARE PUBLISHED.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveStory(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-[600px] bg-[#181818] border border-[#303030] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#303030]">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5F443]">
                    {activeStory.program} · {activeStory.duration}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold uppercase text-[#F5F5F2] mt-1">
                    {activeStory.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  aria-label="Close story modal"
                  className="p-2 border border-[#303030] bg-[#101010] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <blockquote className="mt-6 text-lg font-medium text-[#F5F5F2] border-l-2 border-[#C5F443] pl-4">
                “{activeStory.story}”
              </blockquote>

              <p className="mt-5 text-[15px] text-[#A0A0A0] leading-[1.75]">
                {activeStory.extendedStory}
              </p>

              <p className="mt-6 text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                DEMONSTRATION STORY // VANTA ATHLETICS ARCHIVE
              </p>

              <div className="mt-7 pt-5 border-t border-[#303030] flex justify-end">
                <Button variant="primary" onClick={() => setActiveStory(null)}>
                  CLOSE STORY
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAllModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setShowAllModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-[760px] max-h-[85vh] overflow-y-auto bg-[#181818] border border-[#303030] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#303030]">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5F443]">
                    DEMONSTRATION ARCHIVE
                  </span>
                  <h3 className="text-2xl font-bold uppercase text-[#F5F5F2] mt-1">
                    MEMBER TRANSFORMATION STORIES
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllModal(false)}
                  aria-label="Close all stories"
                  className="p-2 border border-[#303030] bg-[#101010] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-[#303030] mt-2">
                {TRANSFORMATIONS_DATA.map((item) => (
                  <div key={item.name} className="py-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg font-bold uppercase text-[#F5F5F2]">
                        {item.index} — {item.name}
                      </h4>
                      <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C5F443]">
                        {item.program} · {item.duration}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[15px] text-[#A0A0A0] leading-[1.7]">
                      {item.extendedStory}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-5 border-t border-[#303030] flex justify-end">
                <Button variant="primary" onClick={() => setShowAllModal(false)}>
                  DONE
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
