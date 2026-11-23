import React from 'react'
import { motion } from 'framer-motion'
import { Award, Users, Globe, Handshake } from 'lucide-react'

const stats = [
  {
    icon: Award,
    number: '15+',
    unit: 'Years Experience',
    description: 'Pioneering luxury travel & cultural tours',
  },
  {
    icon: Users,
    number: '25,000+',
    unit: 'Happy Travelers',
    description: 'Trusted by global travelers worldwide',
  },
  {
    icon: Globe,
    number: '40+',
    unit: 'Curated Destinations',
    description: 'Handcrafted itineraries across regions',
  },
  {
    icon: Handshake,
    number: '100%',
    unit: 'Local Partnerships',
    description: 'Licensed experts & authentic access',
  },
]

export default function TrustStrip() {
  return (
    <section id="trust" className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-soft-md hover:border-[#F1592A]/40 transition-all duration-300 flex items-start gap-4 cursor-default"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFF2EE] border border-[#F1592A]/20 flex items-center justify-center text-[#F1592A] shrink-0">
                <Icon className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <div className="font-display font-bold text-2xl text-slate-900 leading-none">
                  {stat.number}
                </div>
                <div className="font-display font-bold text-xs text-slate-800 tracking-wide">
                  {stat.unit}
                </div>
                <p className="text-[11px] text-slate-500 font-sans leading-tight">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
