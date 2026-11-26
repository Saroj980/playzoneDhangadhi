import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Baby, HeartHandshake, Gamepad2, Ticket, ShieldCheck, PartyPopper, Check, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const pillars = [
  {
    id: 1,
    pageUrl: '/soft-play',
    icon: Baby,
    iconColor: 'text-sky-500',
    iconBg: 'bg-sky-50 dark:bg-sky-950/50',
    title: 'Soft Play for Little Kids',
    subtitle: 'Ages 1 – 8 Toddler Soft Play',
    description: 'Younger children build coordination and confidence through interactive soft foam climbing towers, crawl tunnels, sensory sand pits, and giant ball pits in a 100% padded zone.',
    color: '#38BDF8',
    borderColor: 'border-sky-200',
    points: ['100% Certified safety foam padding', 'Toddler spiral slides & ball pits', 'Sanitized anti-slip grip socks']
  },
  {
    id: 2,
    pageUrl: '/arcade-vr',
    icon: Gamepad2,
    iconColor: 'text-[#FF5364]',
    iconBg: 'bg-rose-50 dark:bg-rose-950/50',
    title: 'Trampoline & VR for Teens & Adults',
    subtitle: 'Trampoline Park, 50+ Arcades & VR',
    description: 'Built for big kids, teenagers, and adults! Bounce across trampoline courts, dodge the rotating sweeper, ride the mechanical bull, and dive into Egg VR motion simulators.',
    color: '#FF5364',
    borderColor: 'border-rose-200',
    points: ['Trampoline courts, foam pit & rodeo bull', 'Egg VR motion simulators & 360° games', 'Big Punch boxer & prize redemption']
  },
  {
    id: 3,
    pageUrl: '/packages',
    icon: Ticket,
    iconColor: 'text-amber-500',
    iconBg: 'bg-amber-50 dark:bg-amber-950/50',
    title: 'Transparent value & free entry',
    subtitle: 'Free Entry For Accompanying Parents',
    description: 'No hidden gate fees, no forced subscriptions. Parents enter free, flexible custom packages are tailored for every family, and your rechargeable Playcard points never expire across visits.',
    color: '#FFB800',
    borderColor: 'border-amber-200',
    points: ['Free admission for parents & guardians', 'Custom packages & tailored passes', 'Playcard balances never expire']
  },
  {
    id: 4,
    pageUrl: '/soft-play',
    icon: ShieldCheck,
    iconColor: 'text-emerald-500',
    iconBg: 'bg-emerald-50 dark:bg-emerald-950/50',
    title: 'Developed by safety experts',
    subtitle: 'International Amusement Standards',
    description: 'Created with strict hygiene and child safety protocols, our park undergoes daily multi-step sanitation, hospital-grade disinfection, and continuous monitoring by trained staff.',
    color: '#10B981',
    borderColor: 'border-emerald-200',
    points: ['Hospital-grade daily sanitization', 'Trained first-aid & CPR certified team', 'Central AC & continuous air filtration']
  },
  {
    id: 5,
    pageUrl: '/parties',
    icon: PartyPopper,
    iconColor: 'text-purple-500',
    iconBg: 'bg-purple-50 dark:bg-purple-950/50',
    title: 'Party & celebration ready',
    subtitle: 'VIP Birthday Suites & Group Outings',
    description: 'Host unforgettable birthday celebrations and school excursions with private decorated party suites, custom balloon arches, dedicated games hosts, and fresh food platters.',
    color: '#8B5CF6',
    borderColor: 'border-purple-200',
    points: ['Private air-conditioned party suites', 'Dedicated host to run fun group games', 'All-inclusive food & arcade token packages']
  }
]

export default function ValuePropsSection() {
  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#EBF9FF] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Authentic Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#E0F2FE] text-[#0369A1] border-2 border-[#38BDF8]/40 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#38BDF8] rotate-[1deg]"
          >
            <HeartHandshake className="w-4 h-4 text-[#0284C7]" />
            <span>ALL-AGE ENTERTAINMENT • KIDS, TEENS & ADULTS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            An Entertainment Hub <span className="text-[#FF5364]">Built For Every Age</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            From little ones in Soft Play to teenagers & adults in our Trampoline Park, VR Arena, Modern Cafe, and Outdoor Garden—Playzone Dhangadhi brings everyone together.
          </p>
        </div>

        {/* 5 Pillar Cards Grid (Khan Kids Style with Duolingo Tactile 3D Bottoms) */}
        <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((p, idx) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className={`rounded-[32px] p-7 sm:p-8 bg-white dark:bg-slate-800 border-2 ${p.borderColor} border-b-[6px] dark:border-slate-700 shadow-[0_12px_32px_rgba(10,42,102,0.06)] flex flex-col justify-between space-y-6 transition-all ${
                idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
              style={{ borderBottomColor: p.color }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <motion.div 
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    className={`w-14 h-14 rounded-full ${p.iconBg} flex items-center justify-center ${p.iconColor} shrink-0 shadow-md border border-slate-200/50`}
                  >
                    <p.icon className="w-7 h-7" strokeWidth={2.2} />
                  </motion.div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300">
                    {p.subtitle}
                  </span>
                </div>

                <h3 className="font-display font-black text-lg sm:text-xl text-[#0A2A66] dark:text-white leading-snug">
                  {p.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  {p.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                  {p.points.map((pt, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="font-medium pt-0.5">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to={p.pageUrl}
                  className="inline-flex items-center gap-1.5 text-xs font-display font-black text-[#FF5364] hover:text-[#E13D4E] uppercase tracking-wider group"
                >
                  <span>Explore Zone</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Wave Transition into Section 4 (Pastel Lemon #FFF9D7) */}
      <WaveDivider 
        fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
