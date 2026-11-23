import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Gamepad2, Award, Sparkles, ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, MapPin, Zap, Star } from 'lucide-react'

const heroSlides = [
  {
    id: 1,
    tag: 'Outdoor & Skyline Thrills',
    title: "Dhangadhi's Landmark Ferris Wheel & Coasters",
    subtitle: 'Soar above the city skyline on our giant illuminated Ferris wheel and feel the pulse-pounding thrill of high-speed roller coaster loops.',
    icon: Flame,
    badgeText: 'Top Attraction',
    accentColor: 'text-rose-500',
    image: '/logo/playzone.jpeg',
    highlights: ['Giant Illuminated Wheel', '360° Coaster Loops', 'Night Light Show'],
  },
  {
    id: 2,
    tag: 'Indoor VR Simulation',
    title: 'Next-Generation VR Gaming Arena',
    subtitle: 'Step into immersive virtual worlds with Egg VR 2-seater motion simulator pods, 360° VR headsets, dynamic tactile sensations, and multiplayer gaming.',
    icon: Gamepad2,
    badgeText: 'Futuristic Tech',
    accentColor: 'text-sky-600',
    image: '/logo/playzone.jpeg',
    highlights: ['50+ VR Scenarios', 'Full Haptic Seats', 'Squad Multiplayer'],
  },
  {
    id: 3,
    tag: 'Interactive Arcade',
    title: 'Tournament Arcade & Giant Prize Redemption',
    subtitle: 'Test your reflexes across basketball hoops, claw machines, air hockey tables, and claim exclusive plush toys and prizes.',
    icon: Award,
    badgeText: 'Win Prizes',
    accentColor: 'text-amber-600',
    image: '/logo/playzone.jpeg',
    highlights: ['Digital Ticket Count', 'Giant Plush Prizes', 'Live Leaderboards'],
  },
  {
    id: 4,
    tag: 'Family Entertainment',
    title: 'Neon Bumper Cars & Carnival Fun Arena',
    subtitle: 'Enjoy music-filled bumper car arena battles and classic carnival games for parents, youth, and families of all ages.',
    icon: Sparkles,
    badgeText: 'All Ages Fun',
    accentColor: 'text-emerald-600',
    image: '/logo/playzone.jpeg',
    highlights: ['Rubber-Cushioned Cars', 'Neon LED Lighting', 'Safe Arena Grid'],
  },
]

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-slide effect every 6 seconds
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [isPaused])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % heroSlides.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const currentSlide = heroSlides[currentIndex]
  const Icon = currentSlide.icon

  return (
    <section 
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative pt-6 pb-16 md:pt-12 md:pb-24 bg-slate-50 overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-rose-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* Full Scrolling Banner Card */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden relative min-h-[520px] flex flex-col justify-between">
          
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentSlide.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="grid lg:grid-cols-12 gap-8 p-8 sm:p-12 items-center flex-1"
            >
              
              {/* Left Column: Text & Content */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                    <span>{currentSlide.tag}</span>
                  </span>

                  <span className="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{currentSlide.badgeText}</span>
                  </span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tightest leading-[1.05] text-slate-900">
                  {currentSlide.title}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-2xl">
                  {currentSlide.subtitle}
                </p>

                {/* Key Slide Highlights */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {currentSlide.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200/80 text-slate-800 text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-rose-500" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <a 
                    href="#attractions" 
                    className="px-6 py-3.5 rounded-xl font-display text-xs font-bold uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 shadow-md shadow-rose-500/25 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <span>Explore Attraction Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a 
                    href="#location" 
                    className="px-6 py-3.5 rounded-xl font-display text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <MapPin className="w-4 h-4 text-slate-500" />
                    <span>Park Location</span>
                  </a>
                </div>

              </div>

              {/* Right Column: Visual Graphic Banner Showcase */}
              <div className="lg:col-span-5 relative">
                <div className="relative aspect-video lg:aspect-square rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md group">
                  <img 
                    src={currentSlide.image} 
                    alt={currentSlide.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-display font-bold text-xs">Playzone Dhangadhi</span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-500 px-2.5 py-1 rounded-md">
                      Verified Attraction
                    </span>
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Banner Controls & Dots Footer */}
          <div className="border-t border-slate-200/80 px-8 py-4 bg-slate-50/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'w-8 bg-rose-500' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Slide Index Counter & Controls */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-slate-500 font-mono">
                0{currentIndex + 1} / 0{heroSlides.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shadow-sm"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={nextSlide}
                  className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shadow-sm"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Informative Stats Strip Below Hero Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500 shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-xl text-slate-900">50+</div>
              <div className="text-xs text-slate-500 font-medium">Arcade & VR Games</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
              <Star className="w-5 h-5 fill-sky-600 text-sky-600" />
            </div>
            <div>
              <div className="font-display font-bold text-xl text-slate-900">4.9 / 5.0</div>
              <div className="text-xs text-slate-500 font-medium">Visitor Rating</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-500 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-xl text-slate-900">100%</div>
              <div className="text-xs text-slate-500 font-medium">Certified Safe Safety</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-xl text-slate-900">Dhangadhi</div>
              <div className="text-xs text-slate-500 font-medium">Kailali, Nepal</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
