import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Baby,
  Car,
  Ticket,
  Sparkles, 
  Gamepad2, 
  PartyPopper, 
  Utensils, 
  Check,
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Phone,
  Star,
  Users,
  Compass,
  HeartHandshake,
  Zap,
  MessageCircle
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const filterTabs = [
  { id: 'all', label: 'All Passes (5)' },
  { id: 'individual', label: 'Single Passes (3)' },
  { id: 'family', label: 'Family & Parties (2)' },
]

const packages = [
  {
    id: 'soft-play',
    category: 'individual',
    name: 'Junior Soft Play All-Day Pass',
    badge: 'Ages 1 – 8',
    rateLabel: 'Custom Package',
    rateSubtext: 'Inquire for Rates',
    icon: Baby,
    themeColor: '#38BDF8',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    iconBg: 'bg-sky-500 text-white shadow-sky-200/50',
    borderColor: 'border-sky-200 hover:border-sky-400',
    hoverRing: 'hover:ring-4 hover:ring-sky-100',
    btnClass: 'btn-3d-secondary',
    btnText: 'DISCUSS SOFT PLAY PASS',
    phoneCall: '+9779761811558',
    isPopular: false,
    description: 'Safe, colorful, 100% padded wonderland with interactive AR projector games, ball shower volcano, sensory sand pit, and slides.',
    inclusions: [
      'Interactive AR Wall Projector Ball Games',
      'Ball Pit with Magical Ball Shower Volcano',
      'Indoor Sensory Sand Pit with Mini Diggers',
      'Double Wave Slides & Transparent Tube Crawl',
      'Foam Air Guns, Coupe Cars & Lego Tables',
      'Free Entry For Accompanying Parents'
    ],
  },
  {
    id: 'trampoline-pass',
    category: 'individual',
    name: 'Trampoline & Action Arena Pass',
    badge: 'Ages 5 – Adults',
    rateLabel: 'Custom Package',
    rateSubtext: 'Inquire for Rates',
    icon: Zap,
    themeColor: '#109D7B',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    iconBg: 'bg-[#109D7B] text-white shadow-emerald-200/50',
    borderColor: 'border-emerald-200 hover:border-emerald-400',
    hoverRing: 'hover:ring-4 hover:ring-emerald-100',
    btnClass: 'btn-3d btn-3d-mint',
    btnText: 'DISCUSS ACTION PASS',
    phoneCall: '+9779761811558',
    isPopular: false,
    description: 'High-energy trampoline jumping, sticky velcro wall stick-up, mechanical rodeo bull, and giant 8ft rainbow donut slide.',
    inclusions: [
      '2,075 Sq. Ft. Trampoline Arena Access',
      'Giant 8ft Rainbow Donut Tubing Slide',
      'Mechanical Rodeo Bull Ride Challenge',
      'Sticky Velcro Wall with Grip Suit Stick-Up',
      'High-Jump Foam Sponge Pit & Body Zorbing',
      'Court Marshal Supervision & Safety Protocol'
    ],
  },
  {
    id: 'arcade-pass',
    category: 'individual',
    name: 'Arcade & VR Power Pass',
    badge: 'Teens & Gamers',
    rateLabel: 'Custom Package',
    rateSubtext: 'Inquire for Rates',
    icon: Gamepad2,
    themeColor: '#FF5364',
    badgeBg: 'bg-rose-50 text-[#FF5364] border-rose-200',
    iconBg: 'bg-[#FF5364] text-white shadow-rose-200/50',
    borderColor: 'border-[#FF5364] shadow-xl',
    hoverRing: 'ring-4 ring-rose-100 dark:ring-rose-950/40',
    btnClass: 'btn-3d-primary',
    btnText: 'DISCUSS POWER PASS',
    phoneCall: '+9779761811558',
    isPopular: true,
    popularText: 'MOST POPULAR',
    description: 'Immersive next-gen entertainment featuring 2-Seater Egg VR Simulator, Big Punch Boxer, illuminated carousel, and top redemption games.',
    inclusions: [
      '2-Seater Egg VR Motion Simulator Ride',
      'Big Punch Boxing Arcade Power Challenge',
      'AMA Illumination Musical Carousel Ride',
      'Custom Gaming Credits for Arcade & Claw Machines',
      'Access to PS5 & Console Lounge (30 mins)',
      'Playcard credits never expire across visits'
    ],
  },
  {
    id: 'family-combo',
    category: 'family',
    name: 'Family Feast & Play Combo',
    badge: 'Family of 4+',
    rateLabel: 'Tailored Combo',
    rateSubtext: 'Discuss with Our Team',
    icon: Utensils,
    themeColor: '#FFB800',
    badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
    iconBg: 'bg-[#FFB800] text-slate-900 shadow-amber-200/50',
    borderColor: 'border-amber-200 hover:border-amber-400',
    hoverRing: 'hover:ring-4 hover:ring-amber-100',
    btnClass: 'btn-3d-gold',
    btnText: 'DISCUSS FAMILY COMBO',
    phoneCall: '+9779761811558',
    isPopular: false,
    description: 'Combine hot freshly-prepared dining with Soft Play, Trampoline jumping, and thrilling arcade games for the ultimate family day out.',
    inclusions: [
      'Multi-Cuisine Family Meal (Main course + sides)',
      '4 Fresh Mocktails or Hot Barista Beverages',
      'Arcade & Console Gaming Credits included',
      'Soft Play & Trampoline Jumping Access for Kids',
      'Reserved Comfortable Dining Lounge',
      'Free Parking & Air-Conditioned Comfort'
    ],
  },
  {
    id: 'birthday-bash',
    category: 'family',
    name: 'VIP Birthday Celebration Suite',
    badge: 'Private Groups',
    rateLabel: 'VIP Suite Package',
    rateSubtext: 'Discuss with Our Host',
    icon: PartyPopper,
    themeColor: '#8B5CF6',
    badgeBg: 'bg-purple-50 text-purple-800 border-purple-200',
    iconBg: 'bg-[#8B5CF6] text-white shadow-purple-200/50',
    borderColor: 'border-purple-200 hover:border-purple-400',
    hoverRing: 'hover:ring-4 hover:ring-purple-100',
    btnClass: 'btn-3d-purple',
    btnText: 'DISCUSS BIRTHDAY SUITE',
    phoneCall: '+9779761811558',
    isPopular: false,
    description: 'A completely stress-free birthday celebration with private decorated suite, dedicated host, catering platters, and unlimited play across all zones.',
    inclusions: [
      '2.5 Hours Private Decorated Party Room',
      'Custom Balloon Arch & Birthday Backdrop',
      'Dedicated Party Coordinator & Games Host',
      'Snack Platters: Pizzas, Burgers & Fries for kids',
      'Soft Play & Trampoline Arena Access for Guests',
      'Special Arcade Credits & Gift for Birthday Child'
    ],
  },
]

export default function ExperiencePlanner() {
  const [activeTab, setActiveTab] = useState('all')

  const filteredPackages = activeTab === 'all'
    ? packages
    : packages.filter(p => p.category === activeTab)

  return (
    <section id="packages" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FFE4E6] text-[#BE123C] border-2 border-[#F43F5E]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#F43F5E] rotate-[1deg]"
          >
            <Ticket className="w-4 h-4 text-[#E11D48]" />
            <span>CUSTOM PACKAGES • PASSES & COMBOS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Choose Your <span className="text-[#FF5364]">Playzone Adventure!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            All passes include air-conditioned entry, free high-speed WiFi, clean sanitized facilities, and dedicated assistance. Packages are tailored to your group size and preferences—connect with our team to discuss customized details.
          </p>

          {/* Khan Kids & Duolingo Style Interactive Tactile Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ y: 2, scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  className={`px-5 py-2.5 rounded-full text-xs font-display font-black transition-all cursor-pointer ${
                    isActive
                      ? 'btn-3d btn-3d-navy text-white scale-105'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300 shadow-[0_3px_0_#cbd5e1] border-2 border-slate-200/80 dark:border-slate-700'
                  }`}
                >
                  {tab.label}
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* ═══ Responsive Layout with Duolingo Tactile 3D Cards ═══ */}
        <div className={`mt-12 sm:mt-14 grid gap-6 lg:gap-8 mx-auto items-stretch ${
          filteredPackages.length === 2 
            ? 'md:grid-cols-2 max-w-4xl' 
            : 'md:grid-cols-2 lg:grid-cols-3 max-w-7xl'
        }`}>
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                whileHover={{ y: -8, scale: 1.015 }}
                className={`relative rounded-[32px] bg-white dark:bg-slate-800 p-6 sm:p-8 border-2 ${pkg.borderColor} border-b-[6px] ${pkg.hoverRing || ''} shadow-[0_12px_32px_rgba(10,42,102,0.06)] hover:shadow-[0_20px_48px_rgba(10,42,102,0.12)] flex flex-col justify-between transition-all group`}
                style={{ borderBottomColor: pkg.themeColor }}
              >
                
                {/* Popular Pill with Duolingo Continuous Floating Bob */}
                {pkg.isPopular && (
                  <motion.div 
                    animate={{ y: [0, -6, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    className="absolute top-5 right-5 z-10"
                  >
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-[#FF5364] text-white text-[11px] font-display font-black shadow-[0_3px_0_#b82e3d] uppercase tracking-wider">
                      <Star className="w-3.5 h-3.5 fill-white" />
                      <span>{pkg.popularText}</span>
                    </span>
                  </motion.div>
                )}

                <div className="space-y-5">
                  
                  {/* Top Row: Icon + Category Badge */}
                  <div className="flex items-center gap-3.5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 shadow-md ${pkg.iconBg}`}>
                      <pkg.icon className="w-7 h-7" strokeWidth={2.3} />
                    </div>
                    <div>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${pkg.badgeBg}`}>
                        {pkg.badge}
                      </span>
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="space-y-1.5">
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] leading-snug">
                      {pkg.name}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="pt-2 flex items-center gap-2.5">
                      <span className="font-display font-bold text-lg sm:text-xl text-[#0A2A66] dark:text-white">
                        {pkg.rateLabel}
                      </span>
                      <span className="text-xs sm:text-sm font-bold text-[#FF5364]">
                        • {pkg.rateSubtext}
                      </span>
                    </div>
                  </div>

                  {/* Inclusions Checklist */}
                  <div className="pt-4 pb-4 border-t border-b border-slate-100 dark:border-slate-700/80 space-y-2.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      What's Included:
                    </div>
                    <div className="grid grid-cols-1 gap-y-2">
                      {pkg.inclusions.map((inc, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                          <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="leading-snug pt-0.5">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Bottom Action Button & Quick Trust Tags */}
                <div className="pt-5 space-y-2.5">
                  <a
                    href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to discuss/book the ${pkg.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-3d ${pkg.btnClass} w-full py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md cursor-pointer`}
                  >
                    <span>{pkg.btnText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400 font-medium">
                    <span>Direct Consultation</span>
                    <span>•</span>
                    <span>Free Parent Entry</span>
                    <span>•</span>
                    <span>Instant Response</span>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Reassuring Guarantee Strip (Khan Kids Style) */}
        <div className="mt-12 sm:mt-14 rounded-3xl bg-slate-50 dark:bg-slate-800 p-6 sm:p-7 border border-slate-200 dark:border-slate-700 max-w-4xl mx-auto shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div className="flex flex-col items-center gap-2 p-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0 shadow-xs border border-emerald-200/50">
                <ShieldCheck className="w-6 h-6" strokeWidth={2.3} />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">All Taxes Included</span>
              <span className="text-[11px] text-slate-500">Zero hidden fees at counter</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-2">
              <div className="w-12 h-12 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center shrink-0 shadow-xs border border-sky-200/50">
                <Clock className="w-6 h-6" strokeWidth={2.3} />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">Credits Never Expire</span>
              <span className="text-[11px] text-slate-500">Playcards valid forever</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-2">
              <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shrink-0 shadow-xs border border-amber-200/50">
                <HeartHandshake className="w-6 h-6" strokeWidth={2.3} />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">Parents Enter Free</span>
              <span className="text-[11px] text-slate-500">Accompany toddlers at no fee</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-2">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center shrink-0 shadow-xs border border-purple-200/50">
                <Car className="w-6 h-6" strokeWidth={2.3} />
              </div>
              <span className="text-xs font-bold text-slate-800 dark:text-white">Free WiFi & Parking</span>
              <span className="text-[11px] text-slate-500">Guarded spots at Dhangadhi- 03</span>
            </div>
          </div>
        </div>

      </div>

      {/* Wave Transition into Testimonials Section (Soft Cloud Aqua #E9F7FC) */}
      <WaveDivider 
        fillColor="text-[#E9F7FC] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
