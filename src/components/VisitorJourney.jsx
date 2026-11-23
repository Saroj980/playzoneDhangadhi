import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, CreditCard, Gamepad2, Gift, ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Arrive at Playzone Dhangadhi',
    description: 'Located conveniently on Dhangadhi- 03, Kailali with spacious parking and welcome reception desk.',
    icon: MapPin,
    accent: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
  {
    number: '02',
    title: 'Get Your Reloadable Playcard',
    description: 'Grab a digital Playcard at the counter or kiosk. Load any balance to access all rides and arcade games instantly.',
    icon: CreditCard,
    accent: 'text-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
  },
  {
    number: '03',
    title: 'Tap & Experience Attractions',
    description: 'Simply tap your card at any ride entrance, VR simulator, or arcade cabinet for seamless, cashless fun.',
    icon: Gamepad2,
    accent: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
  },
  {
    number: '04',
    title: 'Redeem Rewards & Lounge',
    description: 'Collect your e-tickets on your card and claim plush toys, gadgets, or relax in our food court and cafe.',
    icon: Gift,
    accent: 'text-sky-600',
    bg: 'bg-sky-50',
    border: 'border-sky-200',
  },
]

export default function VisitorJourney() {
  return (
    <section className="py-16 md:py-24 bg-slate-50 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-600 text-xs font-bold uppercase tracking-wider shadow-sm">
            <CreditCard className="w-3.5 h-3.5" />
            <span>Visitor Experience Guide</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            How Your <span className="text-gradient-heading">Visit Works</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-sans">
            Simple 4-step process for a seamless, cashless, hassle-free fun day in Dhangadhi.
          </p>
        </div>

        {/* Step Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="bg-white p-7 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 space-y-4 relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display font-bold text-2xl text-slate-300">
                      {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-xl ${step.bg} ${step.border} border flex items-center justify-center ${step.accent}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed font-sans">
                    {step.description}
                  </p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
