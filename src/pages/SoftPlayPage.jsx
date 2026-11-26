import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Baby, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  HeartHandshake, 
  Star,
  Users,
  Clock,
  Ticket,
  Waves,
  Crown,
  Heart
} from 'lucide-react'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const softPlayAttractions = [
  {
    title: 'Interactive AR Wall Projector',
    desc: 'Children throw soft balls at dynamic animated video game targets—popping balloons and friendly monsters on a giant interactive wall screen!',
    icon: Sparkles,
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-[#FF5364]',
    image: '/images/attractions/ar_wall_projector.jpg',
    badge: 'Interactive Gaming',
    color: 'border-rose-300'
  },
  {
    title: 'Magical Ball Shower & Ball Pit',
    desc: 'Feed soft balls into vacuum suction tubes and watch them erupt into a cascading rainbow ball volcano raining down over the giant ball pit!',
    icon: Waves,
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-600',
    image: '/images/attractions/ball_shower.jpg',
    badge: 'Volcano Eruption',
    color: 'border-sky-300'
  },
  {
    title: 'Giant Donut Tubing Slide (8 Ft)',
    desc: 'Sit inside colorful inflatable donut tubes and zoom down the slick rainbow ramp with 100% padded safety borders and a soft landing!',
    icon: Crown,
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600',
    image: '/images/attractions/donut_slide.jpg',
    badge: 'Thrill Slide',
    color: 'border-amber-300'
  },
  {
    title: 'Indoor Sensory Sand Pit & Legos',
    desc: 'Clean, sanitized indoor sensory sand pit with toy excavators, dump trucks, and castle buckets, plus a dedicated Lego block building station.',
    icon: Heart,
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600',
    image: '/images/attractions/sand_pit.jpg',
    badge: 'Sensory & Creative',
    color: 'border-emerald-300'
  }
]

const safetyRules = [
  'Clean sanitized anti-slip grip socks required at all times',
  '100% High-density impact safety foam on all steel beams & walls',
  'Hospital-grade daily sanitization & deep cleaning before opening',
  'Strict age division: Under 8 soft play zone is protected from older teens',
  'Free admission for parents to supervise directly inside or relax nearby',
  'CPR & First-Aid certified team members present on the floor continuously'
]

export default function SoftPlayPage() {
  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* ═══ 1. Hero Section (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-14 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-50 dark:bg-sky-950/40 border-2 border-sky-200 dark:border-sky-900/60 text-sky-700 dark:text-sky-300 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Baby className="w-4 h-4 text-sky-500" />
                <span>DEDICATED FOR LITTLE KIDS (AGES 1–8) • TODDLER SAFE</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] tracking-tight leading-[1.15]">
                Junior Soft Play <span className="text-[#38BDF8]">Kingdom!</span>
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                A colorful, fully climate-controlled wonderland where toddlers and young children climb, crawl, and dive into giant ball pits with 100% padded safety certification.
              </p>

              {/* 3D Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book the Junior Soft Play Pass.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-secondary w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
                >
                  <Ticket className="w-4 h-4" />
                  <span>DISCUSS SOFT PLAY PASS</span>
                </a>

                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book a visit for my toddler.')}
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
                  <span>100% Padded Impact Foam</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Free Parent Entry</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Daily Hospital-Grade Sanitization</span>
                </div>
              </div>
            </div>

            {/* Right Mascot & Photo Graphic */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[36px] bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-2xl border-4 border-slate-100 dark:border-slate-700">
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                  <img
                    src="/images/attractions/ar_wall_projector.jpg"
                    alt="Soft Play Interactive Wall"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  
                  {/* Mascot PNG Cutout */}
                  <div className="absolute bottom-2 right-4 h-40 sm:h-48 w-auto pointer-events-none filter drop-shadow-xl">
                    <img
                      src="/images/png/softplay_hero.png"
                      alt="Leo the Jumper"
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                        <Baby className="w-3.5 h-3.5" />
                      </div>
                      <span>Leo the Jumper (Ages 1–8)</span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-white max-w-[200px]">
                    <p className="text-xs font-bold leading-tight drop-shadow-md">
                      "Jump, climb, and splash safely into giant ball pits!"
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

      {/* ═══ 2. Soft Play Attractions (Pastel Lemon #FFF9D7) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 dark:bg-amber-950/40 border border-amber-300 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Baby className="w-4 h-4 text-amber-800" />
              <span>REAL SIGNATURE ATTRACTIONS</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
              What's Inside the <span className="text-[#38BDF8]">Kingdom?</span>
            </h2>

            <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
              From our digital AR wall games and volcano ball shower to the 8ft donut slide and indoor sand pit, every attraction is designed for safe active joy.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {softPlayAttractions.map((att, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                className={`rounded-[32px] bg-white dark:bg-slate-800 p-5 sm:p-6 border-3 ${att.color} dark:border-slate-700 shadow-md flex flex-col justify-between space-y-4 group overflow-hidden`}
              >
                <div className="space-y-4">
                  {/* Photo of Real Attraction */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-inner group">
                    <img
                      src={att.image}
                      alt={att.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-2.5 left-2.5">
                      <span className="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[10px] font-bold">
                        {att.badge}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-xs border border-slate-200/50 shrink-0 ${att.iconBg}`}>
                      <att.icon className="w-5 h-5" strokeWidth={2.3} />
                    </div>
                    <h3 className="font-display font-bold text-base text-[#0A2A66] dark:text-white leading-snug">
                      {att.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {att.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

        {/* Wave into Pure White Safety Section */}
        <WaveDivider fillColor="text-white dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 3. Safety & Hygiene Protocols (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="rounded-[40px] bg-slate-50 dark:bg-slate-800 p-8 sm:p-12 border-4 border-slate-100 dark:border-slate-700 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-5 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-200/50">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66]">
                  Our Uncompromising Child Safety Standard
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                  We know that nothing matters more to parents than peace of mind. Playzone is designed to meet strict commercial amusement park safety codes.
                </p>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
                {safetyRules.map((rule, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200/80 dark:border-slate-600 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-snug">
                      {rule}
                    </span>
                  </div>
                ))}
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

