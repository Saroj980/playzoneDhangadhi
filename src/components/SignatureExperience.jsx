import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gamepad2, Utensils, PartyPopper, Repeat, Sparkles, ArrowRight, CheckCircle2, Star, Clock, Trophy } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const journeySteps = [
  {
    id: 'play',
    step: 'STEP 01',
    title: 'PLAY',
    mascot: 'Leo & Dash',
    icon: Gamepad2,
    iconColor: 'text-[#FF5364]',
    subtitle: 'High-Energy Arcades, VR Rides & Soft Play',
    description: 'Dive straight into action! Race on motion simulators, challenge friends on PS5 and Xbox console stations, aim for high scores on arcade cabinets, and let younger kids explore our padded ball pit wonderland.',
    color: '#FF5364',
    bgLight: 'bg-rose-50 dark:bg-rose-950/30',
    borderColor: 'border-rose-400 dark:border-rose-700',
    btnClass: 'btn-3d-primary',
    image: '/images/gaming_zone.jpg',
    png: '/images/png/gaming_hero.png',
    points: [
      '50+ Next-Gen arcade machines & racing simulators',
      'Egg VR 2-seater motion simulator rides',
      'Dedicated toddler ball pit, slides & foam crawl bridges',
      'Electronic ticket points awarded on every win'
    ]
  },
  {
    id: 'eat',
    step: 'STEP 02',
    title: 'EAT',
    mascot: 'Chef Bella',
    icon: Utensils,
    iconColor: 'text-[#FFB800]',
    subtitle: 'Fresh Family Dining, Crispy Snacks & Cold Shakes',
    description: 'All that playing builds an appetite! Head over to our in-house cafe and restaurant for hot stone-baked pizzas, juicy burgers, crispy momos, iced mocktails, and sweet dessert treats.',
    color: '#FFB800',
    bgLight: 'bg-amber-50 dark:bg-amber-950/30',
    borderColor: 'border-amber-400 dark:border-amber-700',
    btnClass: 'btn-3d-gold',
    image: '/images/family_dining.jpg',
    png: '/images/png/dining_hero.png',
    points: [
      'Fresh stone-oven pizzas & handcrafted burgers',
      'Hot Nepalese street favorites & family share platters',
      'Kid-friendly combo meals with cold drinks & fries',
      'Clean, spacious tables with high chairs for little ones'
    ]
  },
  {
    id: 'celebrate',
    step: 'STEP 03',
    title: 'CELEBRATE',
    mascot: 'Sparky the Host',
    icon: PartyPopper,
    iconColor: 'text-[#8B5CF6]',
    subtitle: 'Unforgettable Birthdays & Milestone Parties',
    description: 'Transform birthdays and milestones into extraordinary celebrations! Our private party halls include custom theme decor, balloon arches, dedicated hosts, party games, music, and special gift hampers.',
    color: '#8B5CF6',
    bgLight: 'bg-purple-50 dark:bg-purple-950/30',
    borderColor: 'border-purple-400 dark:border-purple-700',
    btnClass: 'btn-3d-purple',
    image: '/images/birthday_party.jpg',
    png: '/images/png/party_hero.png',
    points: [
      'Private air-conditioned party suites with custom themes',
      'Dedicated game host to entertain all children',
      'Cake-cutting ceremonies with festive lighting & music',
      'All-inclusive food catering and arcade game passes'
    ]
  },
  {
    id: 'repeat',
    step: 'STEP 04',
    title: 'REPEAT',
    mascot: 'The Whole Crew',
    icon: Repeat,
    iconColor: 'text-[#10B981]',
    subtitle: 'Redeem Prizes, Join Tournaments & Make Memories',
    description: 'Redeem the tickets you earned for awesome plushies, toys, and electronics at our prize counter! Collect reward points on your Playzone Card and come back every weekend for fresh thrills.',
    color: '#10B981',
    bgLight: 'bg-emerald-50 dark:bg-emerald-950/30',
    borderColor: 'border-emerald-400 dark:border-emerald-700',
    btnClass: 'btn-3d-mint',
    image: '/images/event_hall.jpg',
    png: '/images/png/softplay_hero.png',
    points: [
      'Instant electronic ticket counter with 100+ prize choices',
      'Playcard points that never expire across visits',
      'Weekend gaming challenges & community tournaments',
      'A warm, welcoming team ready to greet you every time'
    ]
  }
]

export default function SignatureExperience() {
  const [activeStep, setActiveStep] = useState(0)
  const current = journeySteps[activeStep]

  return (
    <section id="experience" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-[#FFF9D7]/60 dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-900/60 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>THE 4-STEP PLAYZONE JOURNEY</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            Play • Eat • Celebrate • <span className="text-emerald-500">Repeat!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Here's what an ideal family day at Playzone Dhangadhi looks like from the moment you step through our doors!
          </p>

          {/* Interactive Bubbly Step Tabs (Khan Kids Style) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-3xl mx-auto">
            {journeySteps.map((step, idx) => {
              const isActive = activeStep === idx
              return (
                <button
                  key={step.id}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3.5 rounded-2xl border-3 flex flex-col items-center justify-center transition-all cursor-pointer ${
                    isActive
                      ? 'border-[#FF5364] bg-white dark:bg-slate-800 shadow-lg scale-105 -translate-y-1'
                      : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/50 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${step.iconColor}`}>
                    <step.icon className="w-6 h-6" strokeWidth={2.3} />
                  </div>
                  <span className="font-display font-bold text-xs uppercase tracking-wider mt-1 text-slate-400">
                    {step.step}
                  </span>
                  <span className={`font-display font-bold text-sm sm:text-base ${
                    isActive ? 'text-[#FF5364]' : 'text-slate-800 dark:text-slate-200'
                  }`}>
                    {step.title}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Journey Showcase Card */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className={`rounded-[36px] bg-white dark:bg-slate-800 border-4 ${current.borderColor} p-6 sm:p-10 shadow-2xl overflow-hidden`}
            >
              <div className="grid lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Column: Image with PNG Cutout Badge */}
                <div className="lg:col-span-6 relative">
                  <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-slate-900 group">
                    <img 
                      src={current.image} 
                      alt={current.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Transparent Mascot Overlay */}
                    <div className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                      <img 
                        src={current.png} 
                        alt={current.mascot} 
                        className="h-full w-auto object-contain transform group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-1.5">
                        <span>{current.emoji}</span>
                        <span>{current.step}: {current.title}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Detailed Narrative & Features */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span>FEATURING {current.mascot.toUpperCase()}</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                      {current.subtitle}
                    </h3>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                    {current.description}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {current.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span className="font-medium">{pt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <a
                      href="#packages"
                      className={`btn-3d ${current.btnClass} px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2 shadow-md`}
                    >
                      <span>SEE PACKAGES FOR {current.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Signature Wave Transition into Section 4 */}
      <WaveDivider 
        fillColor="text-white dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
