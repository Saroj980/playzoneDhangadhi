import React from 'react'
import { motion } from 'framer-motion'
import { Utensils, Gamepad2, PartyPopper, HeartHandshake } from 'lucide-react'

const highlights = [
  {
    icon: Utensils,
    title: 'Family Restaurant',
    subtitle: 'Multi-cuisine dining & fresh snacks',
  },
  {
    icon: Gamepad2,
    title: 'Gaming Zone',
    subtitle: 'Console, arcade & VR entertainment',
  },
  {
    icon: PartyPopper,
    title: 'Party & Event Hall',
    subtitle: 'Birthdays & group celebrations',
  },
  {
    icon: HeartHandshake,
    title: 'Kids Friendly',
    subtitle: 'Safe soft play & padded playground',
  },
]

export default function QuickHighlights() {
  return (
    <section id="quick-highlights" className="relative z-20 py-10 md:py-12 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, idx) => {
            const Icon = item.icon

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="bg-[#F9FAFB] p-6 rounded-3xl border border-slate-200/90 shadow-card hover:shadow-card-hover hover:border-[#FF5364]/40 transition-all duration-300 flex items-center gap-4 cursor-default"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FFF1F2] border border-[#FF5364]/20 flex items-center justify-center text-[#FF5364] shrink-0">
                  <Icon className="w-6 h-6" strokeWidth={2} />
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-display font-bold text-base text-slate-900 leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 font-sans leading-tight">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
