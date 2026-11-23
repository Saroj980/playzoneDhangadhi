import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Building2, 
  Sparkles, 
  MapPin, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2,
  Camera,
  Compass
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const campusHighlights = [
  {
    id: 'ai-facade',
    title: 'Modern Commercial Building Facade',
    tag: 'Architectural Exterior',
    badgeColor: 'bg-rose-500 text-white',
    desc: 'Distinctive curved metallic silver roofline, bold 3D colorful letters "PLAY ZONE DHANGADHI", and expansive upper-floor tinted glass curtain wall reflecting the sky.',
    image: '/images/venue/ai_beautified_facade.jpg',
    specs: ['Curved metallic architectural frame', '3D colorful Playzone logo signage', 'Upper-floor tinted glass curtain wall', 'Polished granite entrance steps']
  },
  {
    id: 'aerial-overview',
    title: 'Full Property Aerial Masterplan',
    tag: '3D Campus Masterplan',
    badgeColor: 'bg-sky-500 text-white',
    desc: 'High-angle bird’s-eye view showing the complete entertainment compound: indoor climate-controlled play arena, outdoor splash pool, playground, secure parking, and boundary wall.',
    image: '/images/venue/overview_aerial_enhanced.jpg',
    specs: ['Central climate-controlled arena', 'Outdoor kids play structures', 'Dedicated motorcycle & car parking', 'Perimeter security & paved promenade']
  },
  {
    id: 'real-daylight',
    title: 'Authentic Real Building in Dhangadhi',
    tag: 'Real Venue Photo',
    badgeColor: 'bg-emerald-600 text-white',
    desc: 'Unedited physical reality of the building structure located on Dhangadhi- 03, Kailali, Nepal — built exactly to the architectural masterplan with vibrant facade accents.',
    image: '/images/venue/real_building_day_enhanced.jpg',
    specs: ['Physical Dhangadhi- 03 location', 'Vibrant red, yellow & green accents', 'Spacious dual-door ground entrance', 'Dhangadhi commercial landmark']
  },
  {
    id: 'entrance-gate',
    title: 'Grand Welcome Gate & Entry Portal',
    tag: 'Main Entrance Portal',
    badgeColor: 'bg-purple-600 text-white',
    desc: 'Modern stone and dark timber entrance portal featuring an arched steel truss and glowing neon "PLAY ZONE DHANGADHI" lettering welcoming families day and night.',
    image: '/images/venue/overview_gate_enhanced.jpg',
    specs: ['Illuminated neon signage', 'Natural stone & timber pillars', 'Wide vehicle & pedestrian gates', 'Staffed security check desk']
  },
  {
    id: 'resort-pool',
    title: 'Resort Swimming Pool & Sun Deck',
    tag: 'Outdoor Leisure Zone',
    badgeColor: 'bg-cyan-600 text-white',
    desc: 'Sparkling outdoor swimming pool bordered by sun loungers, shaded red umbrellas, tropical palm trees, and changing cabins for sunny family afternoons.',
    image: '/images/venue/overview_pool_enhanced.jpg',
    specs: ['Crystal blue swimming pool', 'Shaded sun loungers & umbrellas', 'Tropical landscaping & palms', 'Dedicated changing & shower suites']
  },
  {
    id: 'real-dusk',
    title: 'Evening Atmosphere & Interior Glow',
    tag: 'Twilight Ambiance',
    badgeColor: 'bg-amber-600 text-white',
    desc: 'Stunning dusk perspective highlighting warm interior illumination through the glass curtain wall and festive evening glow of Playzone Dhangadhi.',
    image: '/images/venue/real_building_dusk_enhanced.jpg',
    specs: ['Warm evening ambient lighting', 'Illuminated 2nd-floor lounge', 'Vibrant night-time destination', 'Open late until 9:00 PM (10:30 PM Sat)']
  }
]

export default function VenueOverviewShowcase({ waveFill = "text-white dark:text-[#0B0F19]" }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  const openLightbox = (idx) => {
    setActivePhotoIdx(idx)
    setSelectedPhoto(campusHighlights[idx])
  }

  const nextLightbox = (e) => {
    e?.stopPropagation()
    const newIdx = (activePhotoIdx + 1) % campusHighlights.length
    setActivePhotoIdx(newIdx)
    setSelectedPhoto(campusHighlights[newIdx])
  }

  const prevLightbox = (e) => {
    e?.stopPropagation()
    const newIdx = (activePhotoIdx - 1 + campusHighlights.length) % campusHighlights.length
    setActivePhotoIdx(newIdx)
    setSelectedPhoto(campusHighlights[newIdx])
  }

  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#E9F7FC] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-sky-100/90 dark:bg-sky-950/40 border border-sky-300/80 text-sky-900 dark:text-sky-300 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Camera className="w-4 h-4 text-sky-600" />
            <span>CAMPUS MASTERPLAN & REAL VENUE</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
            Real Overview of the <span className="text-[#FF5364]">Playzone Dhangadhi Campus</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            See the actual physical building and architectural masterplan that makes Playzone Dhangadhi the undisputed landmark for family entertainment in Sudurpashchim Province.
          </p>
        </div>

        {/* 6-Card Overview Grid */}
        <div className="mt-12 sm:mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {campusHighlights.map((item, index) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              onClick={() => openLightbox(index)}
              className="group rounded-[32px] bg-white dark:bg-slate-800/90 border-2 border-slate-200/80 dark:border-slate-700 shadow-[0_4px_25px_rgba(10,42,102,0.06)] hover:shadow-[0_15px_35px_rgba(10,42,102,0.12)] overflow-hidden flex flex-col justify-between cursor-pointer transition-all"
            >
              <div>
                {/* Photo Header */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

                  {/* Category Pill */}
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-md ${item.badgeColor}`}>
                      {item.tag}
                    </span>
                  </div>

                  {/* Expand Icon Badge */}
                  <div className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#FF5364] group-hover:scale-110 transition-all">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display font-bold text-lg text-[#0A2A66] dark:text-white leading-snug group-hover:text-[#FF5364] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed line-clamp-2">
                    {item.desc}
                  </p>

                  {/* Specs List */}
                  <div className="pt-2 space-y-1.5 border-t border-slate-100 dark:border-slate-700/60">
                    {item.specs.slice(0, 3).map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                        <span className="truncate">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Photo Action */}
              <div className="px-6 pb-6 pt-1">
                <div className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 group-hover:bg-[#FF5364] group-hover:text-white text-slate-700 dark:text-slate-200 font-display font-bold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-colors">
                  <span>View High-Res Photo</span>
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-900 rounded-[32px] overflow-hidden border-4 border-slate-700 shadow-2xl flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-black flex items-center justify-center">
                <img 
                  src={selectedPhoto.image} 
                  alt={selectedPhoto.title} 
                  className="w-full h-full object-contain"
                />

                {/* Navigation Arrows */}
                <button
                  onClick={prevLightbox}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextLightbox}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setSelectedPhoto(null)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/70 hover:bg-[#FF5364] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close photo"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Bottom Caption in Modal */}
              <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${selectedPhoto.badgeColor}`}>
                      {selectedPhoto.tag}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      {activePhotoIdx + 1} of {campusHighlights.length}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white">
                    {selectedPhoto.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm font-sans max-w-2xl">
                    {selectedPhoto.desc}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes or inquire about the venue.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d btn-3d-mint px-5 py-2.5 text-xs font-bold text-white shadow-md"
                  >
                    <span>BOOK NOW</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wave Transition into next section */}
      <WaveDivider 
        fillColor={waveFill} 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}

