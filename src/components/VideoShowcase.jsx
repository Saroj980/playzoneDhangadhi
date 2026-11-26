import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Play, 
  X, 
  Sparkles, 
  Eye, 
  Building2, 
  MapPin, 
  Compass, 
  ChevronLeft, 
  ChevronRight,
  Maximize2
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const tourViews = [
  {
    id: 'playzone-layout',
    title: 'Indoor Playzone & Trampoline Arena 3D Layout',
    subtitle: 'Full view of our Soft Play zone for little kids, plus Trampoline Park, Sweeper, Rodeo Bull & Ninja Course for teens and adults',
    category: 'Indoor Arena',
    tag: 'All-Age Floorplan',
    image: '/images/venue/playzone_master_layout.jpg',
    badgeColor: 'bg-emerald-600 text-white'
  },
  {
    id: 'ai-overview',
    title: 'Modern Architectural Campus Overview',
    subtitle: 'Photorealistic architectural view of Playzone Dhangadhi with curved roofline & landscaped promenade',
    category: 'Campus Overview',
    tag: 'Architectural Tour',
    image: '/images/venue/ai_beautified_overview.jpg',
    badgeColor: 'bg-rose-500 text-white'
  },
  {
    id: 'aerial-masterplan',
    title: 'Aerial Masterplan & Property Overview',
    subtitle: 'Full site layout showing climate-controlled arena, swimming pool, outdoor playground & parking',
    category: 'Aerial Masterplan',
    tag: 'Full Property',
    image: '/images/venue/overview_aerial_enhanced.jpg',
    badgeColor: 'bg-sky-500 text-white'
  },
  {
    id: 'real-daylight',
    title: 'Real Building Facade (Daylight)',
    subtitle: 'Authentic physical building in Dhangadhi with colorful 3D letters, tinted glass & entrance canopy',
    category: 'Real Building',
    tag: 'Dhangadhi- 03, Kailali',
    image: '/images/venue/real_building_day_enhanced.jpg',
    badgeColor: 'bg-emerald-600 text-white'
  },
  {
    id: 'grand-gate',
    title: 'Grand Welcome Gate & Entry Portal',
    subtitle: 'Stone and timber entrance portal with glowing illuminated neon signage at Dhangadhi- 03',
    category: 'Welcome Gate',
    tag: 'Main Entrance',
    image: '/images/venue/overview_gate_enhanced.jpg',
    badgeColor: 'bg-purple-600 text-white'
  },
  {
    id: 'resort-pool',
    title: 'Outdoor Swimming Pool & Sun Terrace',
    subtitle: 'Family leisure swimming pool with sun umbrellas, palm trees, and poolside lounge deck',
    category: 'Resort Pool',
    tag: 'Outdoor Leisure',
    image: '/images/venue/overview_pool_enhanced.jpg',
    badgeColor: 'bg-cyan-600 text-white'
  },
  {
    id: 'real-dusk',
    title: 'Real Building at Twilight (Interior Glow)',
    subtitle: 'Evening view capturing the warm glowing interior lights through the 2nd-floor glass facade',
    category: 'Evening Atmosphere',
    tag: 'Night Lights',
    image: '/images/venue/real_building_dusk_enhanced.jpg',
    badgeColor: 'bg-amber-600 text-white'
  }
]

export default function VideoShowcase() {
  const [activeViewIndex, setActiveViewIndex] = useState(0)
  const [modalOpen, setModalOpen] = useState(false)

  const activeView = tourViews[activeViewIndex]

  const nextView = (e) => {
    e?.stopPropagation()
    setActiveViewIndex((prev) => (prev + 1) % tourViews.length)
  }

  const prevView = (e) => {
    e?.stopPropagation()
    setActiveViewIndex((prev) => (prev - 1 + tourViews.length) % tourViews.length)
  }

  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FFE58F] text-[#7A4B00] border-2 border-[#D48806]/40 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#D48806] rotate-[-1deg]"
          >
            <Compass className="w-4 h-4 text-[#D48806]" />
            <span>CAMPUS DISCOVERY • DHANGADHI- 03</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Take a Walk Around Our <span className="text-[#FF5364]">Real Venue!</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Take a visual tour of Dhangadhi’s premier climate-controlled wonderland — featuring our distinctive curved architectural building, grand welcome gate, 50+ arcade & VR zones, soft play kingdom, and resort swimming pool.
          </p>
        </div>

        {/* 16:9 Interactive Tour Card (Khan Kids & Duolingo Floating Physics) */}
        <div className="mt-14 sm:mt-16 max-w-4xl mx-auto relative pt-4 sm:pt-6">
          
          {/* Duolingo Floating Reaction Badge (Top-Right Bobbing - Properly Positioned with Clearance) */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [-1, 2, -1] }}
            transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
            className="absolute top-0 right-2 sm:right-6 z-20 pointer-events-none"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#0A2A66] text-white border-2 border-white/60 shadow-[0_5px_0_#061a3d] text-xs font-display font-black tracking-wide rotate-[2deg]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFE58F]" />
              <span>360° Real Campus Tour!</span>
            </span>
          </motion.div>

          {/* Duolingo Floating Reaction Badge (Bottom-Left Bobbing) */}
          <motion.div
            animate={{ y: [0, 6, 0], rotate: [1.5, -1.5, 1.5] }}
            transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut', delay: 0.3 }}
            className="hidden sm:inline-flex absolute -bottom-3 left-4 z-20 pointer-events-none items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-[#FF5364] text-white border-2 border-white shadow-[0_4px_0_#b82e3d] text-xs font-display font-black rotate-[-2deg]"
          >
            <span>📍 Dhangadhi- 03, Kailali</span>
          </motion.div>

          <div 
            onClick={() => setModalOpen(true)}
            className="group relative rounded-[36px] overflow-hidden aspect-[16/9] bg-slate-900 shadow-2xl border-4 border-white dark:border-slate-700 cursor-pointer hover:shadow-[0_24px_60px_rgba(10,42,102,0.22)] transition-all duration-300"
          >
            {/* Background Image with smooth transition - Pristine & Unobstructed */}
            <motion.img 
              key={activeView.image}
              src={activeView.image} 
              alt={activeView.title}
              initial={{ opacity: 0.85, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover:via-black/10 transition-colors duration-300" />

            {/* Top Badge: Category & Location */}
            <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-md ${activeView.badgeColor}`}>
                {activeView.tag}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-[#FF5364]" />
                <span>Dhangadhi- 03, Kailali</span>
              </span>
            </div>

            {/* Elegant Hover-Only Reveal: Sleek Frosted Glass Fullscreen Prompt (Unobstructed View by Default) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300 px-6 py-3 rounded-full bg-black/70 backdrop-blur-md border border-white/30 text-white shadow-2xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#FF5364] text-white flex items-center justify-center shadow-md">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <span className="font-display font-black text-xs sm:text-sm tracking-wide">
                  Click to View Fullscreen Tour
                </span>
              </div>
            </div>

            {/* Bottom Caption Bar */}
            <div className="absolute bottom-3 sm:bottom-5 left-3 sm:left-5 right-3 sm:right-5 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 text-white">
              <div className="space-y-1 max-w-xl">
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-300 inline-block">
                  View {activeViewIndex + 1} of {tourViews.length} • {activeView.category}
                </span>
                <h3 className="font-display font-bold text-base sm:text-2xl drop-shadow-md leading-tight text-white line-clamp-1 sm:line-clamp-none">
                  {activeView.title}
                </h3>
                <p className="text-[11px] sm:text-sm text-slate-200 line-clamp-1 font-sans hidden sm:block">
                  {activeView.subtitle}
                </p>
              </div>

              {/* Polished Tactile Fullscreen Button */}
              <div className="shrink-0 hidden sm:block">
                <div className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-2xl bg-white/20 hover:bg-[#FF5364] backdrop-blur-md text-white text-xs sm:text-sm font-display font-black tracking-wide border border-white/30 shadow-lg group-hover:bg-[#FF5364] group-hover:border-transparent group-hover:shadow-[0_4px_0_#b82e3d] transition-all">
                  <Maximize2 className="w-4 h-4" />
                  <span>Fullscreen</span>
                </div>
              </div>
            </div>

            {/* Carousel Navigation Arrows */}
            <button
              onClick={prevView}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/45 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg hover:scale-110 active:scale-95 transition-all z-10 cursor-pointer"
              aria-label="Previous view"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextView}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/45 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg hover:scale-110 active:scale-95 transition-all z-10 cursor-pointer"
              aria-label="Next view"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Thumbnails Ribbon with Duolingo Tactile Spring Hover */}
          <div className="mt-6 grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
            {tourViews.map((item, idx) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveViewIndex(idx)}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={`group relative rounded-2xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                  activeViewIndex === idx
                    ? 'border-[#FF5364] ring-3 ring-rose-200 shadow-md shadow-rose-500/20'
                    : 'border-white/80 dark:border-slate-700 opacity-75 hover:opacity-100 hover:border-slate-300'
                }`}
              >
                <img 
                  src={item.image} 
                  alt={item.category} 
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-300" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-1.5">
                  <span className="text-[10px] font-bold text-white truncate drop-shadow-xs">
                    {item.category}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

        </div>

      </div>

      {/* Lightbox Modal with Full-Screen Slideshow */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-900 rounded-[32px] overflow-hidden border-4 border-slate-700 shadow-2xl flex flex-col"
            >
              {/* Main Image in Modal */}
              <div className="relative aspect-[16/9] sm:aspect-[16/9] bg-black flex items-center justify-center">
                <img 
                  src={activeView.image} 
                  alt={activeView.title} 
                  className="w-full h-full object-contain"
                />

                {/* Left / Right Navigation */}
                <button
                  onClick={prevView}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Previous view"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextView}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Next view"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/70 hover:bg-[#FF5364] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Caption & Controls in Modal */}
              <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${activeView.badgeColor}`}>
                      {activeView.tag}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      {activeViewIndex + 1} of {tourViews.length}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    {activeView.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm font-sans max-w-2xl">
                    {activeView.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes or plan a visit.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d btn-3d-mint px-5 py-2.5 text-xs font-bold text-white shadow-md"
                  >
                    <span>BOOK NOW</span>
                  </a>
                  <a
                    href="/visit"
                    className="btn-3d btn-3d-secondary px-5 py-2.5 text-xs font-bold"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wave Transition into Section 3 (Soft Sky #EBF9FF) */}
      <WaveDivider 
        fillColor="text-[#EBF9FF] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
