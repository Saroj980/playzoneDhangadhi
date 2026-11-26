import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Baby, Compass, Gamepad2, Utensils, PartyPopper, HeartHandshake, Check, CheckCircle2, ArrowRight, Sparkles, Star, Flame } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const zones = [
  {
    id: 'softplay',
    pageUrl: '/soft-play',
    icon: Baby,
    name: 'Soft Play (Little Kids)',
    title: 'AR Wall Games, Ball Shower Volcano & Toddler Zone',
    description: 'Designed specially for little ones! Toddlers and young children throw soft balls at animated AR video game targets, slide into the ball pit, and play in clean sensory sand pits.',
    age: 'Little Kids (Ages 1 – 8)',
    image: '/images/attractions/ar_wall_projector.jpg',
    png: '/images/png/softplay_hero.png',
    themeColor: '#38BDF8',
    floatingReaction: '🎯 Little Kids Zone!',
    borderColor: 'border-sky-300',
    btnClass: 'btn-3d-secondary',
    features: [
      'Interactive AR digital wall projector video games',
      'Magical Ball Shower Volcano raining down over ball pit',
      '8-Foot Giant Donut Tubing Slide with soft landing',
      'Indoor Sensory Sand Pit, Lego Table & Air Ball Blasters'
    ]
  },
  {
    id: 'trampoline',
    pageUrl: '/packages',
    icon: Flame,
    name: 'Trampoline (Teens & Adults)',
    title: 'Trampoline Courts, Sweeper, Foam Pit & Rodeo Bull',
    description: 'High-adrenaline jumping and action built for older kids, teenagers, and adults! Bounce across interconnected trampoline courts, dodge the rotating sweeper arm, ride the rodeo bull, and tackle the ninja rope course.',
    age: 'Teens & Adults (All Big Kids)',
    image: '/images/venue/playzone_master_layout.jpg',
    png: '/images/png/gaming_hero.png',
    themeColor: '#10B981',
    floatingReaction: '🦘 Teens & Adults Arena!',
    borderColor: 'border-emerald-300',
    btnClass: 'btn-3d-secondary',
    features: [
      'Interconnected trampoline bounce courts & foam ball pit',
      'Rotating wipeout sweeper arm & polka-dot obstacle spheres',
      'Mechanical Rodeo Bull ride with inflatable safety ring',
      'Rope & ninja adventure zone + sticky velcro wall'
    ]
  },
  {
    id: 'gaming',
    pageUrl: '/arcade-vr',
    icon: Gamepad2,
    name: 'VR & Arcade (Teens & Adults)',
    title: 'Egg VR Simulator, Big Punch Boxer & Arcades',
    description: 'The ultimate gaming & VR arena for teenagers, adults, and older kids! Enjoy our 2-seater Egg VR motion simulator, Big Punch arcade boxer, illuminated carousel, and prize claw games.',
    age: 'Teens, Adults & Older Kids',
    image: '/images/attractions/egg_vr_simulator.jpg',
    png: '/images/png/gaming_hero.png',
    themeColor: '#FF5364',
    floatingReaction: '🕹️ VR & Arcade Arena!',
    borderColor: 'border-rose-300',
    btnClass: 'btn-3d-primary',
    features: [
      '2-Seater Egg VR motion simulator capsule',
      'Big Punch boxing machine with digital score leaderboards',
      'Classic illuminated AMA Carousel merry-go-round',
      'Digital tickets redeemable for plushies and electronics'
    ]
  },
  {
    id: 'dining',
    pageUrl: '/restaurant',
    icon: Utensils,
    name: 'Cafe & Garden',
    title: 'Modern Cafe, Barista Coffee & Outdoor Garden Lounge',
    description: 'Unwind at our warm wood-lit Cafe or chill in our open-air Garden! Enjoy espresso coffee, masala tea, stone-baked pizzas, burgers, momos, and fresh snacks in a cozy Good Food Good Mood vibe.',
    age: 'All Ages • Chill & Dine',
    image: '/images/family_dining.jpg',
    png: '/images/png/dining_hero.png',
    themeColor: '#FFB800',
    floatingReaction: '☕ Cafe & Garden!',
    borderColor: 'border-amber-300',
    btnClass: 'btn-3d-gold',
    features: [
      'Modern Cafe counter with barista coffee, tea & thick shakes',
      'Relaxing Outdoor Garden lounge for teens, adults & families',
      'Stone-baked pizzas, cheesy burgers & authentic Nepalese momos',
      'Cozy cushioned booths & spotlessly clean dining space'
    ]
  },
  {
    id: 'parties',
    pageUrl: '/parties',
    icon: PartyPopper,
    name: 'Party & Event Hall',
    title: 'Modern Party Hall & Birthday Suites',
    description: 'Celebrate birthdays, teen/college meetups, and family milestones in style! Our modern decorated hall features balloon arches, neon backdrops, hanging greenery, food catering, and play passes.',
    age: 'All Ages & Celebrations',
    image: '/images/birthday_party.jpg',
    png: '/images/png/party_hero.png',
    themeColor: '#8B5CF6',
    floatingReaction: '🎉 All-Age Party Hall!',
    borderColor: 'border-purple-300',
    btnClass: 'btn-3d-purple',
    features: [
      'Private air-conditioned party hall with modern LED lighting',
      'Custom balloon arches & Happy Birthday neon stage',
      'Dedicated host to run fun group games & music',
      'Complimentary arcade & trampoline passes for guests'
    ]
  }
]

export default function InsidePlayzoneSection() {
  const [activeTab, setActiveTab] = useState(0)
  const current = zones[activeTab]

  return (
    <section id="inside-playzone" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FFEDD5] text-[#C2410C] border-2 border-[#EA580C]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#EA580C] rotate-[-1deg]"
          >
            <Compass className="w-4 h-4 text-[#EA580C]" />
            <span>STEP INSIDE • 5 SIGNATURE WORLDS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Where Fun & Games <span className="text-[#FF5364]">Come Alive!</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Kids and families can explore dozens of playful activities, games, and treats across 4 signature attraction worlds.
          </p>

          {/* Khan Kids & Duolingo Style Tactile Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
            {zones.map((zone, idx) => {
              const isActive = activeTab === idx
              return (
                <motion.button
                  key={zone.id}
                  onClick={() => setActiveTab(idx)}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ y: 2, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`px-5 py-3 rounded-full text-xs sm:text-sm font-display font-black transition-all flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'btn-3d btn-3d-primary text-white scale-105'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-50 shadow-[0_3px_0_#e2e8f0] border-2 border-amber-200/80 dark:border-slate-700'
                  }`}
                >
                  <zone.icon className="w-4 h-4" />
                  <span>{zone.name}</span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Tab Showcase Card with Duolingo Continuous Floating Motion */}
        <div className="mt-12 sm:mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="rounded-[36px] bg-white dark:bg-slate-800 p-6 sm:p-10 border-4 border-white dark:border-slate-700 shadow-2xl overflow-hidden relative"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                
                {/* Visual Image with Duolingo Floating Cutout & Reaction Badge */}
                <div className="lg:col-span-6 relative">
                  
                  {/* Floating Duolingo Reaction Sticker Badge */}
                  <motion.div
                    animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }}
                    transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
                    className="absolute -top-3 -right-2 sm:-right-4 z-20 pointer-events-none"
                  >
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-2xl bg-[#0A2A66] text-white border-2 border-white shadow-[0_4px_0_#061a3d] text-xs font-display font-black rotate-[2deg]">
                      {current.floatingReaction}
                    </span>
                  </motion.div>

                  <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-lg group">
                    <img 
                      src={current.image} 
                      alt={current.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Transparent Cutout Hero with Duolingo Continuous Sine-Wave Floating Bob */}
                    <motion.div 
                      animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
                      transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
                      className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
                    >
                      <img 
                        src={current.png} 
                        alt={current.name} 
                        className="h-full w-auto object-contain"
                      />
                    </motion.div>

                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center text-[#FF5364] shrink-0">
                          <current.icon className="w-3.5 h-3.5" />
                        </div>
                        <span>{current.name} ({current.age})</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="space-y-2">
                    <span className="text-xs font-display font-black uppercase text-[#FF5364] tracking-wider">
                      {current.name} Experience
                    </span>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-[#0A2A66] dark:text-white leading-snug">
                      {current.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                    {current.description}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    {current.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="font-medium pt-0.5">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                    <Link
                      to={current.pageUrl}
                      className={`btn-3d ${current.btnClass} w-full sm:w-auto px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md`}
                    >
                      <span>EXPLORE {current.name.toUpperCase()} PAGE</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to book a pass for ${current.name}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-3d btn-3d-mint w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 text-white shadow-md"
                    >
                      <span>BOOK NOW</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Wave Transition into Packages Section (Pure White #FFFFFF) */}
      <WaveDivider 
        fillColor="text-white dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
