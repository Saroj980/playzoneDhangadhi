import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Baby,
  Trophy, 
  Star, 
  Gamepad2, 
  HeartHandshake, 
  Utensils, 
  PartyPopper, 
  ArrowRight, 
  ShieldCheck, 
  Phone, 
  Check, 
  Smile,
  Compass,
  Award,
  Sparkles,
  Ticket,
  MessageCircle
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const mascotCharacters = [
  {
    id: 'softplay',
    name: 'Leo the Jumper',
    zone: 'Soft Play Kingdom',
    age: 'Little Kids (1–8)',
    color: '#38BDF8',
    bubbleBg: 'bg-sky-500 text-white',
    badgeText: 'Ball Pits & Slides',
    png: '/images/png/softplay_hero.png',
    realPhoto: '/images/attractions/ar_wall_projector.jpg',
    speech: 'Jump, climb, and dive into giant ball pits!',
    floatingBadge: '🏰 Kids Soft Play (1–8)',
    icon: Baby
  },
  {
    id: 'gaming',
    name: 'Dash the Gamer',
    zone: 'Trampoline, VR & Arcade',
    age: 'Teens & Adults',
    color: '#FF5364',
    bubbleBg: 'bg-[#FF5364] text-white',
    badgeText: 'Trampoline, VR & Bull',
    png: '/images/png/gaming_hero.png',
    realPhoto: '/images/venue/playzone_master_layout.jpg',
    speech: 'Bounce on trampolines, ride the bull & battle in VR!',
    floatingBadge: '🦘 Teens & Adults Arena',
    icon: Gamepad2
  },
  {
    id: 'dining',
    name: 'Chef Bella',
    zone: 'Cafe & Garden Lounge',
    age: 'All Ages',
    color: '#FFB800',
    bubbleBg: 'bg-amber-500 text-slate-900',
    badgeText: 'Coffee, Snacks & Garden',
    png: '/images/png/dining_hero.png',
    realPhoto: '/images/family_dining.jpg',
    speech: 'Fresh coffee, momos, pizzas & relaxing garden vibes!',
    floatingBadge: '☕ Cafe & Garden',
    icon: Utensils
  },
  {
    id: 'party',
    name: 'Sparky the Host',
    zone: 'VIP Party & Event Hall',
    age: 'All Ages',
    color: '#8B5CF6',
    bubbleBg: 'bg-purple-500 text-white',
    badgeText: 'Decor, DJ & Cake',
    png: '/images/png/party_hero.png',
    realPhoto: '/images/birthday_party.jpg',
    speech: 'Unforgettable birthdays & milestone bashes for all ages!',
    floatingBadge: '🎉 All-Age Party Hall',
    icon: PartyPopper
  }
]

export default function HeroSection() {
  const [activeMascotIndex, setActiveMascotIndex] = useState(0)
  const activeMascot = mascotCharacters[activeMascotIndex]

  return (
    <div className="relative pt-24 sm:pt-28 lg:pt-32 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300 overflow-hidden">
      
      {/* ═══ Khan Kids Playful Whimsical Background Blobs ═══ */}
      <div className="absolute top-16 left-8 w-36 h-36 rounded-full bg-rose-100/60 dark:bg-rose-900/10 blur-3xl pointer-events-none" />
      <div className="absolute top-44 right-16 w-48 h-48 rounded-full bg-sky-100/70 dark:bg-sky-900/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-56 h-56 rounded-full bg-amber-100/60 dark:bg-amber-900/10 blur-3xl pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 lg:pb-16 z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ═══ Left Column: Headline, Brand Pillars, Tactile CTAs ═══ */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Khan Kids Style Playful Top Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 border-2 border-rose-200 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-xs"
            >
              <Trophy className="w-4 h-4 text-amber-500 fill-amber-400" />
              <span>DHANGADHI’S #1 FAMILY ENTERTAINMENT PARK</span>
            </motion.div>

            {/* Main Headline (Khan Kids Authentic Fredoka Typography) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.1 }}
              className="space-y-2"
            >
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[56px] text-[#0A2A66] leading-[1.12] tracking-tight">
                Where All Ages <span className="text-[#FF5364] inline-block hover:scale-105 transition-transform">PLAY</span>,
                <br />
                Friends & Families <span className="text-[#FFB800] inline-block hover:scale-105 transition-transform">CHILL</span> &
                <br />
                Memories <span className="text-[#38BDF8] inline-block hover:scale-105 transition-transform">BEGIN!</span>
              </h1>
            </motion.div>

            {/* Official Slogan & 4 Pillars Strip (from visiting card) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 pb-1">
              {[
                { label: 'FUN', color: 'bg-emerald-50 text-emerald-700 border-emerald-300' },
                { label: 'FOOD', color: 'bg-rose-50 text-[#FF5364] border-rose-300' },
                { label: 'FITNESS', color: 'bg-sky-50 text-sky-700 border-sky-300' },
                { label: 'ADVENTURE', color: 'bg-amber-50 text-amber-800 border-amber-300' }
              ].map((pill) => (
                <span key={pill.label} className={`px-3.5 py-1 rounded-full text-xs font-display font-bold tracking-wider border-2 shadow-2xs ${pill.color}`}>
                  {pill.label}
                </span>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Not just for kids—welcome to Dhangadhi’s all-age entertainment hub for 
              <strong> kids, teenagers & adults</strong>! Enjoy high-energy 
              <strong> Trampoline & VR Games</strong> for teens & adults, a padded 
              <strong> Soft Play</strong> zone for little ones, plus our cozy 
              <strong> Cafe, Outdoor Garden</strong> & <strong>Party Hall</strong>.
            </motion.p>

            {/* Khan Kids / Duolingo Tactile 3D Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2"
            >
              <Link 
                to="/packages"
                className="btn-3d btn-3d-primary w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold tracking-wide flex items-center justify-center gap-2.5 shadow-xl group"
              >
                <span>EXPLORE PACKAGES & PASSES</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link 
                to="/parties"
                className="btn-3d btn-3d-gold w-full sm:w-auto px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
              >
                <PartyPopper className="w-4 h-4 text-slate-800" />
                <span>BOOK BIRTHDAY SUITE</span>
              </Link>

              <a 
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book a visit or passes for my family.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-mint w-full sm:w-auto px-6 py-3.5 sm:py-4 text-sm font-bold tracking-wide flex items-center justify-center gap-2 text-white shadow-md"
              >
                <ArrowRight className="w-4 h-4" />
                <span>BOOK NOW</span>
              </a>
            </motion.div>

            {/* Quick Guarantees Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs font-bold text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>100% Padded Safety Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Central AC & Clean Air</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span>Free Parking & High-Speed WiFi</span>
              </div>
            </div>

          </div>

          {/* ═══ Right Column: Duolingo-Inspired Floating Mascot & Visual Showcase ═══ */}
          <div className="lg:col-span-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22, delay: 0.2 }}
              className="relative flex flex-col items-center"
            >
              {/* Pastel Halo Ring Behind Visual */}
              <div className="absolute -inset-4 rounded-[44px] bg-gradient-to-tr from-sky-100 via-amber-100 to-rose-100 dark:from-slate-800 dark:to-slate-800/60 blur-2xl opacity-70 pointer-events-none" />

              {/* Main Rounded Visual Showcase Card */}
              <div className="relative w-full rounded-[40px] bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-[0_20px_50px_rgba(10,42,102,0.1)] border-4 border-slate-100 dark:border-slate-700 overflow-visible">
                
                {/* Active Photo Area */}
                <div className="relative rounded-[30px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                  <AnimatePresence mode="wait">
                    <motion.img 
                      key={activeMascot.id}
                      src={activeMascot.realPhoto} 
                      alt={activeMascot.zone}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  {/* ─── DUOLINGO ANIMATION: Character Mascot with Continuous Sine-Wave Bobbing ─── */}
                  <motion.div 
                    key={`png-${activeMascot.id}`}
                    initial={{ y: 25, scale: 0.85, opacity: 0 }}
                    animate={{ 
                      y: [0, -10, 0],
                      scale: 1,
                      opacity: 1,
                      rotate: [0, 1.5, -1.5, 0]
                    }}
                    transition={{
                      y: {
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      rotate: {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                      },
                      scale: {
                        type: 'spring',
                        stiffness: 350,
                        damping: 18
                      },
                      opacity: { duration: 0.25 }
                    }}
                    className="absolute -bottom-2 right-2 h-40 sm:h-48 w-auto pointer-events-none filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.55)] z-20"
                  >
                    <img 
                      src={activeMascot.png} 
                      alt={activeMascot.name} 
                      className="h-full w-auto object-contain"
                    />
                  </motion.div>

                  {/* Character Name Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md backdrop-blur-sm flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center text-[#FF5364] shrink-0">
                        <activeMascot.icon className="w-3.5 h-3.5" />
                      </div>
                      <span>{activeMascot.name}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FF5364] text-white ml-0.5">
                        {activeMascot.age}
                      </span>
                    </span>
                  </div>

                  {/* Duolingo Floating Speech Bubble */}
                  <motion.div 
                    key={`bubble-${activeMascot.id}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.15 }}
                    className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 max-w-[150px] sm:max-w-[210px] bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white p-2 sm:p-3 rounded-2xl shadow-lg border border-white/60 backdrop-blur-sm z-10"
                  >
                    <p className="text-[11px] sm:text-xs font-bold leading-tight">
                      "{activeMascot.speech}"
                    </p>
                  </motion.div>

                </div>

                {/* ─── DUOLINGO ANIMATION: Floating Reaction Sticker Badge ─── */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -top-3 right-1 sm:-top-3.5 sm:-right-3.5 z-30 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-amber-400 text-slate-900 font-display font-bold text-[11px] sm:text-xs shadow-lg border-2 border-white"
                >
                  {activeMascot.floatingBadge}
                </motion.div>

                {/* Interactive Mascot Selector Pills */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/80">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5 text-center">
                    Tap a Character to Explore Zones
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {mascotCharacters.map((char, index) => {
                      const Icon = char.icon
                      const isSelected = activeMascotIndex === index
                      return (
                        <motion.button
                          key={char.id}
                          onClick={() => setActiveMascotIndex(index)}
                          whileHover={{ scale: 1.06, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          transition={{ type: 'spring', stiffness: 450, damping: 16 }}
                          className={`p-2 rounded-2xl flex flex-col items-center text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A2A66] text-white shadow-md'
                              : 'bg-slate-50 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mb-1"
                            style={{ backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : `${char.color}25`, color: isSelected ? '#FFFFFF' : char.color }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[10px] font-bold line-clamp-1">
                            {char.name.split(' ')[0]}
                          </span>
                        </motion.button>
                      )
                    })}
                  </div>
                </div>

              </div>

            </motion.div>
          </div>

        </div>

      </div>

      {/* Wave Transition into Section 2 (Pastel Lemon #FFF9D7) */}
      <WaveDivider 
        fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </div>
  )
}
