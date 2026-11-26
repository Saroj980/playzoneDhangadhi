import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Gamepad2, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Trophy, 
  Flame,
  Zap,
  Ticket,
  Gift
} from 'lucide-react'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const arcadeFeatures = [
  {
    title: 'Egg VR 2-Seater Simulator',
    desc: 'Futuristic motion egg capsule with 360° VR headsets, dynamic seat tilts, and synchronized wind effects for breathtaking space and roller coaster rides!',
    icon: Zap,
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-[#FF5364]',
    image: '/images/attractions/egg_vr_simulator.jpg',
    badge: 'VR Motion Simulator',
    color: 'border-rose-300'
  },
  {
    title: 'Big Punch Boxing Arcade',
    desc: 'Put your strength to the ultimate test! Punch the hanging leather bag to set new leaderboard records with cheering friends in our arcade arena.',
    icon: Trophy,
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600',
    image: '/images/attractions/big_punch_arcade.jpg',
    badge: 'Power Punch',
    color: 'border-amber-300'
  },
  {
    title: 'Illuminated AMA Carousel',
    desc: 'A magical rotating merry-go-round with glowing golden canopy lights and painted steeds—perfect for young children, toddlers, and family photos.',
    icon: Sparkles,
    iconBg: 'bg-purple-100 dark:bg-purple-900/60 text-purple-600',
    image: '/images/attractions/carousel_ride.jpg',
    badge: 'Family Carousel',
    color: 'border-purple-300'
  },
  {
    title: 'Mechanical Rodeo Bull Ride',
    desc: 'Hold on tight as the bucking mechanical bull spins and jumps over a giant multi-colored inflatable safety mattress! Safe, hilarious fun for all ages.',
    icon: Flame,
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-600',
    image: '/images/attractions/mechanical_bull.jpg',
    badge: 'Rodeo Challenge',
    color: 'border-sky-300'
  }
]

export default function ArcadeVrPage() {
  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* ═══ 1. Hero Section (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-14 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-900/60 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-sm">
                <Gamepad2 className="w-4 h-4" />
                <span>BUILT FOR TEENS, ADULTS & GAMERS • 50+ VR & ARCADES</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] tracking-tight leading-[1.15]">
                VR, Arcade & <span className="text-[#FF5364]">Action Arena!</span>
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                The ultimate entertainment arena for teenagers, adults, and older kids in Dhangadhi! Dive into 360° VR motion simulators, trampoline & rodeo bull challenges, competitive arcades, and instant prize redemption.
              </p>

              {/* 3D Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book the Arcade & VR Power Pass.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-primary w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
                >
                  <Ticket className="w-4 h-4" />
                  <span>DISCUSS POWER PASS</span>
                </a>

                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book a visit for Arcade & VR.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-white w-full sm:w-auto px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200"
                >
                  <ArrowRight className="w-4 h-4 text-[#FF5364]" />
                  <span>BOOK NOW</span>
                </a>
              </div>

              {/* Trust Checkmarks */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs font-bold text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Rechargeable Cards Never Expire</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>50+ Multiplayer Cabinets</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Real Plush & Tech Prizes</span>
                </div>
              </div>
            </div>

            {/* Right Mascot & Photo Graphic */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[36px] bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-2xl border-4 border-slate-100 dark:border-slate-700">
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                  <img
                    src="/images/attractions/egg_vr_simulator.jpg"
                    alt="2-Seater Egg VR Simulator"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  
                  {/* Mascot PNG Cutout */}
                  <div className="absolute bottom-2 right-4 h-40 sm:h-48 w-auto pointer-events-none filter drop-shadow-xl">
                    <img
                      src="/images/png/gaming_hero.png"
                      alt="Dash the Gamer"
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                        <Gamepad2 className="w-3.5 h-3.5" />
                      </div>
                      <span>Dash the Gamer (Kids & Teens)</span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-white max-w-[200px]">
                    <p className="text-xs font-bold leading-tight drop-shadow-md">
                      "Experience Egg VR motion & beat the Big Punch high score!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Wave into Pastel Lemon Section */}
        <WaveDivider fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 2. Featured Game Attractions (Pastel Lemon #FFF9D7) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 dark:bg-amber-950/40 border border-amber-300 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Gamepad2 className="w-4 h-4 text-amber-800" />
              <span>REAL SIGNATURE MACHINES</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
              Featured Gaming <span className="text-[#FF5364]">Worlds</span>
            </h2>

            <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
              From our 2-seater Egg VR motion cinema and Big Punch boxing machine to the illuminated carousel and mechanical rodeo bull!
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {arcadeFeatures.map((feat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className={`rounded-[32px] bg-white dark:bg-slate-800 p-5 sm:p-6 border-3 ${feat.color} dark:border-slate-700 shadow-md flex flex-col justify-between space-y-4 group overflow-hidden`}
              >
                <div className="space-y-4">
                  {/* Photo of Real Machine */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-inner group">
                    <img
                      src={feat.image}
                      alt={feat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[10px] font-bold">
                        {feat.badge}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-xs border border-slate-200/50 shrink-0 ${feat.iconBg}`}>
                      <feat.icon className="w-5 h-5" strokeWidth={2.3} />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0A2A66] dark:text-white leading-snug">
                      {feat.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Wave into Pure White Smartcard Section */}
        <WaveDivider fillColor="text-white dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 3. Rechargeable Playcard System (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-[40px] bg-white dark:bg-slate-800 p-8 sm:p-12 border-4 border-white dark:border-slate-700 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <span className="px-3.5 py-1 rounded-full bg-rose-50 text-[#FF5364] text-xs font-bold uppercase tracking-wider border border-rose-200">
                  SMART RECHARGE SYSTEM
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] leading-snug">
                  One Card. Tap to Play. Credits Never Expire.
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                  No coins or paper tickets to lose! Simply tap your rechargeable Playzone Smartcard on any machine to start playing. Your points and ticket balances stay safe on your account forever.
                </p>
                
                <div className="pt-2">
                  <Link
                    to="/packages"
                    className="btn-3d btn-3d-primary px-7 py-3 text-xs font-bold tracking-wide inline-flex items-center gap-2"
                  >
                    <span>VIEW RECHARGE BUNDLES</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4 text-center">
                <div className="p-5 rounded-2xl bg-rose-50 dark:bg-slate-700/60 border border-rose-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-[#FF5364]">50+</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Active Game Cabinets</div>
                </div>
                <div className="p-5 rounded-2xl bg-sky-50 dark:bg-slate-700/60 border border-sky-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-sky-500">360°</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">VR Motion Rides</div>
                </div>
                <div className="p-5 rounded-2xl bg-amber-50 dark:bg-slate-700/60 border border-amber-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-amber-500">100%</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Instant Redemption</div>
                </div>
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-slate-700/60 border border-emerald-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-emerald-500">Custom</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Flexible Game Bundles</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Wave into Soft Sky CTA Section */}
        <WaveDivider fillColor="text-[#EBF9FF] dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 4. Final CTA Banner ═══ */}
      <CtaBanner />

    </div>
  )
}

