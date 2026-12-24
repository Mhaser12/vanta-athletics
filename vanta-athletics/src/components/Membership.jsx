import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import Button from './Button';

export const PRICING_PLANS = [
  {
    id: 'starter',
    tier: 'STARTER',
    optionLabel: 'Starter ($39/mo)',
    price: 39,
    currency: '$',
    period: 'MONTH',
    popular: false,
    description: 'Essential open-gym access and foundational group training.',
    features: [
      'Full Gym Access.',
      'Standard Equipment Access.',
      'Locker Room Access.',
      'Two Group Classes.',
      'Community Access.',
    ],
    cta: 'CHOOSE STARTER',
  },
  {
    id: 'performance',
    tier: 'PERFORMANCE',
    optionLabel: 'Performance ($69/mo)',
    price: 69,
    currency: '$',
    period: 'MONTH',
    popular: true,
    badge: 'MOST POPULAR',
    description: 'Unlimited classes, structured assessments, and measurable tracking.',
    features: [
      'Everything in Starter.',
      'Unlimited Group Classes.',
      'Fitness Assessment.',
      'Monthly Progress Tracking.',
      'Priority Class Booking.',
    ],
    cta: 'CHOOSE PERFORMANCE',
  },
  {
    id: 'elite',
    tier: 'ELITE',
    optionLabel: 'Elite ($119/mo)',
    price: 119,
    currency: '$',
    period: 'MONTH',
    popular: false,
    description: 'High-touch 1-on-1 coaching, custom programming, and nutrition.',
    features: [
      'Everything in Performance.',
      'Four Personal Training Sessions.',
      'Custom Workout Plan.',
      'Nutrition Guidance.',
      'Priority Coach Support.',
    ],
    cta: 'CHOOSE ELITE',
  },
];

export default function Membership({ plans = PRICING_PLANS, onSelectPlan }) {
  return (
    <section
      id="membership"
      className="relative w-full bg-[#101010] py-24 sm:py-32 lg:py-36 border-b border-[#303030]"
    >
      <div className="vanta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[820px] mb-14 sm:mb-20"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-6 h-[1px] bg-[#C5F443]" />
            <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.22em] text-[#C5F443]">
              06 / INVEST IN YOURSELF
            </span>
          </div>

          <h2
            className="font-bold uppercase tracking-[-0.025em] text-[#F5F5F2] leading-[1.03]"
            style={{ fontSize: 'clamp(32px, 4.6vw, 62px)' }}
          >
            FIND THE MEMBERSHIP THAT MOVES YOU.
          </h2>

          <p className="mt-4 max-w-[580px] text-[#A0A0A0] leading-[1.7] text-[15.5px]">
            Choose a membership that supports your goals, your lifestyle and your commitment to becoming stronger.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -3 }}
              className={`relative flex flex-col justify-between p-7 sm:p-9 transition-colors duration-250 ${
                plan.popular
                  ? 'bg-[#202020] border-2 border-[#C5F443]'
                  : 'bg-[#181818] border border-[#303030] hover:border-[#A0A0A0]/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[#F5F5F2]">
                    {plan.tier}
                  </span>

                  {plan.popular ? (
                    <span className="bg-[#C5F443] text-[#101010] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
                      {plan.badge || 'MOST POPULAR'}
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#A0A0A0]">
                      0{idx + 1}
                    </span>
                  )}
                </div>

                <div className="pb-6 border-b border-[#303030]">
                  <div className="flex items-baseline gap-2">
                    <span
                      className="font-bold tracking-[-0.03em] text-[#F5F5F2] leading-none"
                      style={{ fontSize: 'clamp(42px, 3.8vw, 56px)' }}
                    >
                      {plan.currency}
                      {plan.price}
                    </span>
                    <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-[#A0A0A0]">
                      / {plan.period}
                    </span>
                  </div>
                  <p className="mt-3.5 text-[14px] text-[#A0A0A0] leading-[1.6]">
                    {plan.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[15px] text-[#F5F5F2]"
                    >
                      <span
                        className={`w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 border ${
                          plan.popular
                            ? 'border-[#C5F443] bg-[#C5F443]/15 text-[#C5F443]'
                            : 'border-[#303030] bg-[#101010] text-[#C5F443]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="leading-[1.5]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 pt-6 border-t border-[#303030]">
                <Button
                  variant={plan.popular ? 'primary' : 'secondary'}
                  fullWidth
                  icon={ArrowRight}
                  onClick={() =>
                    onSelectPlan &&
                    onSelectPlan({
                      membership: plan.optionLabel,
                      message: `Enquiring about the ${plan.tier} (${plan.currency}${plan.price}/${plan.period.toLowerCase()}) membership plan.`,
                    })
                  }
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-[11px] font-mono uppercase tracking-[0.16em] text-[#A0A0A0]">
          * ILLUSTRATIVE MEMBERSHIP RATES FOR DEMONSTRATION PURPOSES.
        </p>
      </div>
    </section>
  );
}
