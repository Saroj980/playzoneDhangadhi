import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  Star, 
  Utensils, 
  Gamepad2, 
  HeartHandshake, 
  Sparkles, 
  Users, 
  GraduationCap, 
  Smile, 
  ArrowRight,
  Coffee,
  Check,
  Baby,
  PartyPopper
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const audiencePaths = [
  {
    id: 'parents',
    icon: Baby,
    badge: 'FOR PARENTS & TODDLERS',
    title: 'Pure Peace of Mind While Kids Play Safely',
    headline: 'Relax with Fresh Coffee While Your Little Ones Play Under Caring Eyes',
    description: 'We know how exhausting family outings can be. At Playzone Dhangadhi, parents can unwind at comfortable cafe tables with direct sightlines into our 100% padded, monitored soft play arena.',
    themeColor: '#38BDF8',
    borderColor: 'border-sky-300 dark:border-sky-800',
    bgBadge: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300',
    btnClass: 'btn-3d-secondary',
    image: '/images/kids_softplay.jpg',
    png: '/images/png/softplay_hero.png',
    points: [
      '100% Impact-absorbing foam padded flooring and rounded edges',
      'Daily medical-grade steam sanitization of all ball pit balls',
      'Trained and attentive safety supervisors inside the play zone',
      'High-speed WiFi, clean sanitized restrooms & diaper changing area',
      'Comfortable cafe seating with unobstructed view of the play area'
    ]
  },
  {
    id: 'teens',
    icon: Gamepad2,
    badge: 'FOR TEENS & GAMERS',
    title: 'Competitive Esports, VR Thrills & Prize Games',
    headline: 'Epic Multiplayer Battles, VR Rides & Prize Redemption',
    description: 'Looking for heart-pounding entertainment? Jump into our next-generation arcade arena equipped with PS5 consoles, Xbox multiplayer stations, immersive VR motion rides, air hockey, and claw machines with big prizes.',
    themeColor: '#FF5364',
    borderColor: 'border-rose-300 dark:border-rose-800',
    bgBadge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300',
    btnClass: 'btn-3d-primary',
    image: '/images/gaming_zone.jpg',
    png: '/images/png/gaming_hero.png',
    points: [
      'Dedicated console stations featuring FIFA, Tekken, and racing games',
      'High-thrill Egg VR motion simulators with interactive headsets',
      'Air hockey tables & fast-paced arcade basketball shootouts',
      'Win digital tickets and exchange them for plushies & gadgets',
      'Special weekend tournaments with leaderboards and prizes'
    ]
  },
  {
    id: 'groups',
    icon: PartyPopper,
    badge: 'FOR SCHOOLS & GROUP EVENTS',
    title: 'Hassle-Free Celebrations & Structured Outings',
    headline: 'Stress-Free Birthdays, School Excursions & Family Gatherings',
    description: 'Hosting 15 or 150 guests? Our spacious event venues, dedicated party hosts, custom balloon themes, and bundled food + game packages make group celebrations seamless and memorable.',
    themeColor: '#8B5CF6',
    borderColor: 'border-purple-300 dark:border-purple-800',
    bgBadge: 'bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300',
    btnClass: 'btn-3d-purple',
    image: '/images/birthday_party.jpg',
    png: '/images/png/party_hero.png',
    points: [
      'Private air-conditioned party hall accommodating up to 150+ guests',
      'Audio-visual projection system, wireless mics & party sound',
      'Special tailored field-trip packages for schools and youth groups',
      'Custom catering menus: pizzas, burgers, momos, and fresh juices',
      'Dedicated party coordinator managing games, cake, and schedule'
    ]
  }
]

export default function WhyFamiliesLoveUs() {
  const [activeTab, setActiveTab] = useState(0)
  const current = audiencePaths[activeTab]

  return (
    <section id="why-us" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Khan Kids Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-50 dark:bg-sky-950/40 border-2 border-sky-200 dark:border-sky-900/60 text-sky-600 dark:text-sky-400 text-xs font-bold uppercase tracking-wider shadow-sm">
            <HeartHandshake className="w-4 h-4 fill-current" />
            <span>CUSTOM-CRAFTED FOR EVERY VISITOR</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            Tailored Fun for <span className="text-sky-500">Every Generation!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Just like Khan Academy Kids designs distinct pathways for parents and learners, Playzone is built to delight every age group in Dhangadhi.
          </p>

          {/* Interactive Bubbly Audience Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            {audiencePaths.map((path, idx) => {
              const isActive = activeTab === idx
              return (
                <button
                  key={path.id}
                  onClick={() => setActiveTab(idx)}
                  className={`px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                    isActive
                      ? 'btn-3d btn-3d-secondary text-white scale-105'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <path.icon className="w-4 h-4" />
                  <span>{path.badge}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Audience Detail Card Showcase */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className={`rounded-[36px] bg-white dark:bg-slate-800/90 border-4 ${current.borderColor} p-6 sm:p-10 shadow-2xl overflow-hidden`}
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Visual Area with Cutout Mascot */}
                <div className="lg:col-span-6 relative">
                  <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-xl group">
                    <img 
                      src={current.image} 
                      alt={current.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Transparent Cutout Hero */}
                    <div className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                      <img 
                        src={current.png} 
                        alt={current.badge} 
                        className="h-full w-auto object-contain transform group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    <div className="absolute top-4 left-4">
                      <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-md ${current.bgBadge}`}>
                        {current.emoji} {current.badge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
                      {current.headline}
                    </h3>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                    {current.description}
                  </p>

                  <div className="space-y-3 pt-2">
                    {current.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={3} />
                        </div>
                        <span className="font-medium">{pt}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <a
                      href="#packages"
                      className={`btn-3d ${current.btnClass} px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2 shadow-md`}
                    >
                      <span>PLAN YOUR VISIT TODAY</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Signature Wave Transition into Section 5 */}
      <WaveDivider 
        fillColor="text-[#FFF9D7]/60 dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
