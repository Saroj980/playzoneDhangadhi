import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Gamepad2, 
  Utensils, 
  PartyPopper, 
  HeartHandshake, 
  Users, 
  ArrowRight, 
  Flame, 
  Sparkles, 
  CheckCircle2,
  Star,
  ShieldCheck,
  Award,
  Baby
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const zones = [
  {
    id: 'softplay',
    category: 'softplay',
    mascot: 'Leo the Jumper',
    icon: Baby,
    title: 'Junior Soft Play Wonderland',
    subtitle: 'Safe, Padded & Colorful Play for Little Explorers',
    description: 'A magical, fully padded indoor playground where toddlers and young children can climb, slide, crawl, and dive into giant ball pits safely.',
    age: 'Ages 1 – 8',
    image: '/images/kids_softplay.jpg',
    png: '/images/png/softplay_hero.png',
    themeColor: '#38BDF8',
    borderColor: 'border-sky-300 dark:border-sky-800',
    headerBg: 'bg-gradient-to-r from-sky-400 to-sky-600',
    cardBg: 'bg-sky-50/50 dark:bg-sky-950/20',
    badgeClass: 'bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    btnClass: 'btn-3d-secondary',
    anchor: '#packages',
    points: [
      'Giant colorful ball pit with slide tunnels',
      'High-density impact-absorbing padded floors & walls',
      'Soft foam obstacle towers & crawl bridges',
      'Clean hygiene protocol & sanitized anti-slip grip socks',
      'Continuous supervision by caring child safety assistants'
    ]
  },
  {
    id: 'gaming',
    category: 'gaming',
    mascot: 'Dash the Gamer',
    icon: Gamepad2,
    title: 'Arcade & VR Battle Arena',
    subtitle: 'Consoles, Motion Simulators & Prize Redemption',
    description: 'The ultimate gaming paradise featuring competitive PS5 & Xbox stations, exhilarating Egg VR motion rides, air hockey, and claw machines with big prizes.',
    age: 'Kids, Teens & Adults',
    image: '/images/gaming_zone.jpg',
    png: '/images/png/gaming_hero.png',
    themeColor: '#FF5364',
    borderColor: 'border-rose-300 dark:border-rose-800',
    headerBg: 'bg-gradient-to-r from-rose-500 to-[#FF5364]',
    cardBg: 'bg-rose-50/50 dark:bg-rose-950/20',
    badgeClass: 'bg-rose-100 text-rose-700 dark:bg-rose-900/60 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    btnClass: 'btn-3d-primary',
    anchor: '#gaming',
    points: [
      '50+ Next-Gen arcade cabinets & multiplayer games',
      'PS5 & Xbox console lounge with latest multiplayer hits',
      'Egg VR motion simulator rides',
      'Air hockey tables & basketball shootout machines',
      'Instant electronic ticket counter for plushies & prizes'
    ]
  },
  {
    id: 'dining',
    category: 'dining',
    mascot: 'Chef Bella',
    icon: Utensils,
    title: 'Family Feast Restaurant & Cafe',
    subtitle: 'Fresh Meals, Stone-Oven Pizzas & Sweet Treats',
    description: 'Recharge with freshly prepared multi-cuisine family meals, crispy snacks, wood-fired pizzas, mocktails, and sweet treats in our comfortable dining lounge.',
    age: 'The Whole Family',
    image: '/images/family_dining.jpg',
    png: '/images/png/dining_hero.png',
    themeColor: '#FFB800',
    borderColor: 'border-amber-300 dark:border-amber-800',
    headerBg: 'bg-gradient-to-r from-amber-400 to-amber-500',
    cardBg: 'bg-amber-50/50 dark:bg-amber-950/20',
    badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    btnClass: 'btn-3d-gold',
    anchor: '#restaurant',
    points: [
      'Stone-oven baked pizzas, cheesy burgers & crispy fries',
      'Authentic Nepalese momos, chowmein & family platters',
      'Child-friendly mini-combos with juices & ice creams',
      'Fresh fruit mocktails, milkshakes & barista-crafted coffee',
      'Comfortable seating with panoramic view of the play zones'
    ]
  },
  {
    id: 'events',
    category: 'events',
    mascot: 'Sparky the Host',
    icon: PartyPopper,
    title: 'VIP Birthday & Celebration Suites',
    subtitle: 'Stress-Free Themed Parties & Group Gatherings',
    description: 'Celebrate special milestones in style! Our private decorated party halls include dedicated hosts, custom balloon themes, music, food platters, and arcade passes.',
    age: 'All Birthday Kids & Groups',
    image: '/images/birthday_party.jpg',
    png: '/images/png/party_hero.png',
    themeColor: '#8B5CF6',
    borderColor: 'border-purple-300 dark:border-purple-800',
    headerBg: 'bg-gradient-to-r from-purple-500 to-purple-700',
    cardBg: 'bg-purple-50/50 dark:bg-purple-950/20',
    badgeClass: 'bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300 border-purple-200 dark:border-purple-800',
    btnClass: 'btn-3d-purple',
    anchor: '#party-hall',
    points: [
      'Private soundproof party hall with balloon arches & backdrops',
      'Dedicated party coordinator & enthusiastic game hosts',
      'Customized cake cutting ceremonies & photographer support',
      'Catered party snacks, pizzas & drinks for all young guests',
      'Bonus arcade game tokens loaded on special birthday cards'
    ]
  }
]

const categories = [
  { id: 'all', label: 'All Playzone Worlds', icon: Sparkles },
  { id: 'softplay', label: 'Soft Play & Toddlers', icon: Baby },
  { id: 'gaming', label: 'Arcade & VR', icon: Gamepad2 },
  { id: 'dining', label: 'Restaurant & Cafe', icon: Utensils },
  { id: 'events', label: 'Birthdays & Hall', icon: PartyPopper },
]

export default function ExploreServices() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredZones = activeCategory === 'all' 
    ? zones 
    : zones.filter(z => z.category === activeCategory)

  return (
    <section id="services" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-[#EBF9FF] dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* Background Whimsical Accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header (Khan Academy Kids Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-900/60 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>DISCOVER OUR 4 SIGNATURE WORLDS</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
            Every Zone is a Whole <span className="text-[#FF5364]">New Adventure!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            From toddlers learning to jump to teenagers battling in VR and parents enjoying hot stone-baked pizza, 
            there's non-stop joy waiting around every corner in Playzone Dhangadhi.
          </p>

          {/* Khan Kids Bubbly Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'btn-3d btn-3d-primary text-white scale-105'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 4 Chunky Bubbly Cards Grid (Khan Kids Style) */}
        <div className="mt-12 grid md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence>
            {filteredZones.map((zone) => (
              <motion.div
                key={zone.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`rounded-[32px] overflow-hidden border-4 ${zone.borderColor} ${zone.cardBg} bg-white dark:bg-slate-800/80 shadow-[0_12px_36px_rgba(15,23,42,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] flex flex-col justify-between transition-all hover:-translate-y-1.5`}
              >
                {/* Visual Banner Header */}
                <div className="relative h-60 sm:h-64 overflow-hidden group">
                  <img 
                    src={zone.image} 
                    alt={zone.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

                  {/* Transparent PNG Mascot Cutout Overlay */}
                  <div className="absolute bottom-2 right-4 h-36 sm:h-40 w-auto pointer-events-none filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]">
                    <img 
                      src={zone.png} 
                      alt={zone.mascot} 
                      className="h-full w-auto object-contain transform group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Mascot Badge */}
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap items-center gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md backdrop-blur-md flex items-center gap-2">
                      <zone.icon className="w-4 h-4 text-[#FF5364]" />
                      <span>{zone.mascot}</span>
                    </span>

                    <span className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold border border-white/20">
                      {zone.age}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white leading-tight">
                      {zone.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                      {zone.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                      {zone.description}
                    </p>

                    {/* Highlights Bullet List with Checkmarks */}
                    <div className="pt-2 space-y-2">
                      {zone.points.map((pt, idx) => (
                        <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3D Action Button */}
                  <div className="pt-2">
                    <a
                      href={zone.anchor}
                      className={`btn-3d ${zone.btnClass} w-full py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md`}
                    >
                      <span>EXPLORE THIS ZONE</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Signature Wave Divider to Section 3 */}
      <WaveDivider 
        fillColor="text-[#F8FAFC] dark:text-[#0F172A]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
