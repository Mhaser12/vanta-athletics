import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, Check } from 'lucide-react';
import Button from './Button';

export const PROGRAMS_DATA = [
  {
    id: 'strength-conditioning',
    number: 'PROGRAM 01',
    shortNum: '01',
    title: 'STRENGTH & CONDITIONING',
    description:
      'Build functional strength, improve power and develop a stronger foundation through structured resistance training.',
    image:
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85',
    alt: 'Athlete performing heavy compound barbell lift in dark strength studio',
    focus: 'Compound Strength · Force Output · Progressive Overload',
    schedule: 'Mon – Sat · 60 Min Structured Blocks',
    highlights: [
      'Periodized barbell and posterior-chain strength cycles',
      'Explosive power development and movement mechanics',
      'Coach-monitored load progression and form calibration',
    ],
  },
  {
    id: 'fat-loss',
    number: 'PROGRAM 02',
    shortNum: '02',
    title: 'FAT LOSS TRANSFORMATION',
    description:
      'Combine intelligent training, consistency and expert guidance to build sustainable fitness habits.',
    image:
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1400&q=85',
    alt: 'Athlete training with kettlebells and metabolic conditioning equipment',
    focus: 'Metabolic Conditioning · Body Recomposition · Habit Systems',
    schedule: 'Daily Sessions · 50 Min Metabolic Conditioning',
    highlights: [
      'High-output resistance circuits engineered to preserve lean mass',
      'Bi-weekly body composition and performance checkpoints',
      'Sustainable weekly training cadence built around your schedule',
    ],
  },
  {
    id: 'personal-training',
    number: 'PROGRAM 03',
    shortNum: '03',
    title: 'PERSONAL TRAINING',
    description:
      'Get individual attention, personalized workout plans and professional coaching tailored to your goals.',
    image:
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1400&q=85',
    alt: 'Dedicated performance coach guiding athlete through precision training',
    focus: '1-on-1 Programming · Movement Assessment · Direct Accountability',
    schedule: 'By Appointment · 60 Min Private Coaching',
    highlights: [
      'Comprehensive mobility, asymmetry, and baseline strength diagnostics',
      'Bespoke multi-week training blueprint updated every microcycle',
      'Dedicated floor coaching with real-time technique refinement',
    ],
  },
  {
    id: 'hiit-group',
    number: 'PROGRAM 04',
    shortNum: '04',
    title: 'HIIT & GROUP TRAINING',
    description:
      'Push your limits through high-intensity workouts designed to improve endurance, speed and conditioning.',
    image:
      'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1400&q=85',
    alt: 'High-intensity conditioning athletes working on rowers and turf',
    focus: 'Anaerobic Capacity · Speed Endurance · Team Energy',
    schedule: '50+ Weekly Classes · 45 Min High-Output Intervals',
    highlights: [
      'Heart-rate-zoned interval blocks combining ergs, sleds, and bodyweight',
      'Capped class sizes ensuring space, equipment, and coach feedback',
      'Competitive, high-accountability training atmosphere',
    ],
  },
];

export default function Programs({ onSelectAction }) {
  const [selectedProgram, setSelectedProgram] = useState(null);

  return (
    <section
      id="programs"
      className="relative w-full bg-[#101010] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 sm:mb-20"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-[1px] bg-[#C5F443]" />
              <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
                02 / FIND YOUR EDGE
              </span>
            </div>
            <h2
              className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
              style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
            >
              TRAINING THAT MATCHES YOUR AMBITION.
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[#A0A0A0] leading-[1.7] text-[15.5px]">
              Every goal requires a different approach. Discover training programs designed to challenge your limits and help you reach your potential.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-10">
          {PROGRAMS_DATA.map((program, idx) => {
            const isOffsetColumn = idx % 2 === 1;
            return (
              <motion.article
                key={program.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: (idx % 2) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative bg-[#181818] border border-[#303030] hover:border-[#C5F443]/70 transition-colors duration-250 flex flex-col justify-between ${
                  isOffsetColumn ? 'md:mt-10 lg:mt-14' : 'md:mb-10 lg:mb-14'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#202020]">
                  <img
                    src={program.image}
                    alt={program.alt}
                    width="1400"
                    height="875"
                    loading="lazy"
                    className="w-full h-full object-cover object-center contrast-[1.08] brightness-[0.82] transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#101010]/25 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="bg-[#101010]/90 border border-[#303030] px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#C5F443]">
                      {program.number}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#F5F5F2]/80 bg-[#101010]/75 px-2.5 py-1 border border-[#303030]/80">
                      VANTA // {program.shortNum}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3
                      className="font-bold uppercase tracking-[-0.015em] text-[#F5F5F2] leading-[1.15] group-hover:text-[#C5F443] transition-colors"
                      style={{ fontSize: 'clamp(21px, 1.9vw, 26px)' }}
                    >
                      {program.title}
                    </h3>

                    <p className="mt-3.5 text-[15px] text-[#A0A0A0] leading-[1.7]">
                      {program.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#303030] flex items-center justify-between">
                    <Button
                      variant="link"
                      icon={ArrowUpRight}
                      onClick={() => setSelectedProgram(program)}
                    >
                      EXPLORE PROGRAM
                    </Button>
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0]">
                      0{idx + 1} / 04
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedProgram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#101010]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedProgram(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="program-modal-title"
              className="w-full max-w-[660px] bg-[#181818] border border-[#303030] overflow-hidden shadow-2xl"
            >
              <div className="relative h-56 w-full overflow-hidden bg-[#202020]">
                <img
                  src={selectedProgram.image}
                  alt={selectedProgram.alt}
                  width="1400"
                  height="875"
                  className="w-full h-full object-cover object-center brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProgram(null)}
                  aria-label="Close program details"
                  className="absolute top-4 right-4 p-2.5 bg-[#101010]/90 border border-[#303030] text-[#F5F5F2] hover:border-[#C5F443] hover:text-[#C5F443] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#C5F443]">
                    {selectedProgram.number}
                  </span>
                  <h3
                    id="program-modal-title"
                    className="text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F5F5F2] mt-1"
                  >
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2.5 pb-5 border-b border-[#303030] text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
                  <span className="bg-[#202020] border border-[#303030] px-3 py-1.5 text-[#F5F5F2]">
                    {selectedProgram.focus}
                  </span>
                  <span className="bg-[#202020] border border-[#303030] px-3 py-1.5">
                    {selectedProgram.schedule}
                  </span>
                </div>

                <p className="mt-5 text-[15px] text-[#A0A0A0] leading-[1.7]">
                  {selectedProgram.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {selectedProgram.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[14px] text-[#F5F5F2]"
                    >
                      <Check className="w-4 h-4 text-[#C5F443] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-[#303030] flex flex-col sm:flex-row gap-3 justify-end">
                  <Button variant="secondary" onClick={() => setSelectedProgram(null)}>
                    CLOSE
                  </Button>
                  <Button
                    variant="primary"
                    icon={ArrowUpRight}
                    onClick={() => {
                      const title = selectedProgram.title;
                      setSelectedProgram(null);
                      if (onSelectAction) {
                        onSelectAction({
                          membership: 'Performance ($69/mo)',
                          message: `Interested in ${title} — requesting an introductory coaching session.`,
                        });
                      }
                    }}
                  >
                    ENQUIRE ABOUT PROGRAM
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
