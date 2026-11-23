import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Snowflake, Users, Award, CheckCircle2, Sparkles, HeartHandshake, Eye, Sparkle } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const safetyPillars = [
  {
    icon: ShieldCheck,
    title: '100% Certified Safety & Maintenance',
    description: 'Every slide, foam block, arcade simulator, and VR seat undergoes thorough morning inspections to meet international amusement park safety guidelines.',
    badge: 'International Standards',
    themeColor: '#FF5364',
    cardBg: 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50',
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-[#FF5364]',
    points: [
      'Certified impact-absorbing safety foam padding',
      'Daily mechanical inspections of all consoles & rides',
      'Trained first-aid & CPR certified team members on site'
    ]
  },
  {
    icon: Snowflake,
    title: 'Central Climate Control & Fresh Air',
    description: 'Escape the heat or rain! Our entire venue is climate-controlled with advanced air filtration systems ensuring comfortable temperature and pure breathing air all year.',
    badge: 'Year-Round Comfort',
    themeColor: '#38BDF8',
    cardBg: 'bg-sky-50/60 dark:bg-sky-950/20 border-sky-200 dark:border-sky-900/50',
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-500',
    points: [
      'Continuous central air conditioning in all zones',
      'Advanced air circulation & dust filtration filters',
      'Spacious cool seating lounges for relaxing parents'
    ]
  },
  {
    icon: Eye,
    title: 'Continuous Friendly Supervision',
    description: 'Our attentive, warm staff monitor the play zones to assist young kids, referee fun games, encourage good sportsmanship, and ensure parents have total peace of mind.',
    badge: 'Caring Staff',
    themeColor: '#FFB800',
    cardBg: 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50',
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600',
    points: [
      'Dedicated attendants stationed inside the soft play arena',
      'CCTV monitored zones for added security',
      'Lost-and-found support & child wristband identification'
    ]
  },
  {
    icon: Award,
    title: 'Medical-Grade Daily Hygiene Protocol',
    description: 'Cleanliness is our top promise. Every single ball pit sphere, play obstacle, game controller, and dining table is sanitized daily with hospital-safe disinfectants.',
    badge: 'Clean & Sanitized',
    themeColor: '#10B981',
    cardBg: 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50',
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600',
    points: [
      'Hospital-grade non-toxic disinfectant cleaning',
      'Mandatory clean anti-slip grip sock rule in soft play',
      'Spotlessly maintained restrooms with diaper stations'
    ]
  }
]

export default function ParkHighlights() {
  return (
    <section id="safety" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-900/60 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider shadow-sm">
            <ShieldCheck className="w-4 h-4 fill-current" />
            <span>OUR UNCOMPROMISING SAFETY PROMISE</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            Clean, Safe & Supervised <span className="text-emerald-500">Every Single Day!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Just like Khan Academy Kids is praised worldwide for safety and child-first standards, 
            Playzone Dhangadhi is built on the highest safety, hygiene, and supervision protocols in Nepal.
          </p>
        </div>

        {/* 4 Chunky Safety Pillar Cards (Khan Kids Style) */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {safetyPillars.map((p, idx) => {
            const Icon = p.icon
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className={`rounded-[32px] p-7 sm:p-8 border-4 ${p.cardBg} bg-white dark:bg-slate-800/90 shadow-lg flex flex-col justify-between space-y-6 transition-all`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-14 h-14 rounded-2xl ${p.iconBg} flex items-center justify-center shadow-xs`}>
                      <p.icon className="w-7 h-7" strokeWidth={2.3} />
                    </div>

                    <span className="px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 text-xs font-bold border border-slate-200 dark:border-slate-700 shadow-sm">
                      {p.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {p.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                    {p.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="font-medium">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>

      {/* Wave Transition into Section 7 */}
      <WaveDivider 
        fillColor="text-[#E9F7FC]/70 dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
