import React from 'react'
import { motion } from 'framer-motion'
import { Award, ShieldCheck, Star, Sparkles, HeartHandshake, Check, CheckCircle2 } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const awards = [
  {
    id: 1,
    icon: Award,
    badgeText: '#1 IN DHANGADHI',
    title: 'Top Family Choice Award',
    description: 'Voted the #1 safe, screen-balanced, and active indoor family amusement park across Kailali and Sudurpashchim province.',
    year: '2025 – 2026',
    color: 'text-amber-500',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40',
    borderColor: 'border-amber-200 dark:border-amber-900/60'
  },
  {
    id: 2,
    icon: ShieldCheck,
    badgeText: 'CERTIFIED SAFETY',
    title: '100% Padded Safety Standard',
    description: 'Exceeds international commercial playground standards with high-density impact foam, round edges, and non-toxic materials.',
    year: 'Verified Safe',
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40',
    borderColor: 'border-emerald-200 dark:border-emerald-900/60'
  },
  {
    id: 3,
    icon: Star,
    badgeText: 'PARENTS CHOICE',
    title: 'Gold Celebration Standard',
    description: 'Celebrated by over 1,200+ parents for flawless birthday party management, custom balloon themes, and stress-free event coordination.',
    year: '4.9 ★ Rating',
    color: 'text-rose-500',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40',
    borderColor: 'border-rose-200 dark:border-rose-900/60'
  },
  {
    id: 4,
    icon: ShieldCheck,
    badgeText: 'HYGIENE RATED A+',
    title: 'Hospital-Grade Sanitization',
    description: 'Daily multi-step deep cleaning, continuous hospital-grade air filtration, and mandatory sanitized anti-slip grip sock rule.',
    year: 'Daily Audited',
    color: 'text-sky-500',
    bgColor: 'bg-sky-50 dark:bg-sky-950/40',
    borderColor: 'border-sky-200 dark:border-sky-900/60'
  }
]

export default function AwardsSection() {
  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FEF3C7] text-[#92400E] border-2 border-[#F59E0B]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#F59E0B] rotate-[1deg]"
          >
            <Award className="w-4 h-4 text-[#D97706]" />
            <span>SAFETY & EXCELLENCE • TRUSTED STANDARDS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Proud to be Dhangadhi's <span className="text-[#FF5364]">#1 Trusted Choice</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Recognized by local pediatricians, educators, and over 10,000+ families for our uncompromised safety, spotless hygiene, and joyful atmosphere.
          </p>
        </div>

        {/* 4 Awards Grid with Duolingo Tactile 3D Cards */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award) => {
            const Icon = award.icon
            return (
              <motion.div
                key={award.id}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                className={`rounded-[28px] p-6 sm:p-7 bg-white dark:bg-slate-800 border-2 ${award.borderColor} border-b-[5px] shadow-[0_10px_28px_rgba(10,42,102,0.06)] flex flex-col justify-between space-y-5 transition-all text-center sm:text-left`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between sm:justify-start gap-3">
                    <motion.div 
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.35 }}
                      className={`w-14 h-14 rounded-full ${award.bgColor} flex items-center justify-center shrink-0 shadow-md border border-slate-200/50`}
                    >
                      <Icon className={`w-7 h-7 ${award.color}`} strokeWidth={2.2} />
                    </motion.div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-[10px] font-display font-black uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      {award.badgeText}
                    </span>
                  </div>

                  <h3 className="font-display font-black text-base sm:text-lg text-[#0A2A66] dark:text-white leading-snug">
                    {award.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {award.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-bold">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>Verified</span>
                  </span>
                  <span>{award.year}</span>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>

      {/* Wave Transition into Latest News Section (Pure White #FFFFFF) */}
      <WaveDivider 
        fillColor="text-white dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
