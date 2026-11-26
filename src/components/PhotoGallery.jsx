import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Camera, 
  X, 
  Maximize2, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Building2, 
  Gamepad2, 
  Baby, 
  Utensils, 
  PartyPopper,
  Waves,
  Zap
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const galleryItems = [
  {
    id: 1,
    title: 'Modern Commercial Building Facade',
    subtitle: 'Curved metallic frame, 3D colorful letters & glass curtain wall',
    category: 'Building & Campus',
    icon: Building2,
    image: '/images/venue/ai_beautified_facade.jpg',
  },
  {
    id: 2,
    title: 'Real Building Exterior (Daylight)',
    subtitle: 'Authentic physical building in Dhangadhi with vibrant facade accents',
    category: 'Building & Campus',
    icon: Building2,
    image: '/images/venue/real_building_day_enhanced.jpg',
  },
  {
    id: 3,
    title: 'Aerial Property Masterplan',
    subtitle: 'Full campus layout showing arena, pool, playground & parking',
    category: 'Building & Campus',
    icon: Building2,
    image: '/images/venue/overview_aerial_enhanced.jpg',
  },
  {
    id: 4,
    title: 'Grand Welcome Gate Portal',
    subtitle: 'Stone & timber entrance with illuminated neon sign at Dhangadhi- 03',
    category: 'Building & Campus',
    icon: Building2,
    image: '/images/venue/overview_gate_enhanced.jpg',
  },
  {
    id: 5,
    title: 'Outdoor Resort Swimming Pool',
    subtitle: 'Crystal blue leisure pool, sun loungers & red umbrellas',
    category: 'Building & Campus',
    icon: Waves,
    image: '/images/venue/overview_pool_enhanced.jpg',
  },
  {
    id: 6,
    title: 'High-Energy Arcade & Console Arena',
    subtitle: 'PS5 stations, VR simulators & retro arcade cabinets',
    category: 'Gaming Zone',
    icon: Gamepad2,
    image: '/images/gaming_zone.jpg',
  },
  {
    id: 7,
    title: 'Junior Soft Play Ball Pit & Obstacles',
    subtitle: 'Colorful, safe padded playground for toddlers',
    category: 'Soft Play',
    icon: Baby,
    image: '/images/kids_softplay.jpg',
  },
  {
    id: 8,
    title: 'Modern Cafe & Outdoor Garden Lounge',
    subtitle: 'Barista coffee, masala tea, snacks & cozy Good Food Good Mood vibes',
    category: 'Cafe & Garden',
    icon: Utensils,
    image: '/images/family_dining.jpg',
  },
  {
    id: 9,
    title: 'Modern Birthday & Celebration Hall',
    subtitle: 'Balloon arches, neon backdrop, hanging greenery & group dining',
    category: 'Birthday Parties',
    icon: PartyPopper,
    image: '/images/birthday_party.jpg',
  },
  {
    id: 10,
    title: 'Spacious Group Event Hall',
    subtitle: 'Ideal for school outings, reunions & milestone events',
    category: 'Birthday Parties',
    icon: Sparkles,
    image: '/images/event_hall.jpg',
  },
  {
    id: 11,
    title: 'Evening Twilight & Interior Glow',
    subtitle: 'Warm evening lighting illuminating the glass facade at dusk',
    category: 'Building & Campus',
    icon: Building2,
    image: '/images/venue/real_building_dusk_enhanced.jpg',
  },
  {
    id: 12,
    title: '8ft Rainbow Donut Tubing Slide',
    subtitle: 'High-speed downhill sliding on inflatable donuts into a padded landing zone',
    category: 'Trampoline & Action',
    icon: Zap,
    image: '/images/attractions/donut_slide.jpg',
  },
  {
    id: 13,
    title: '3D Playzone & Trampoline Arena Layout',
    subtitle: 'Full view of Soft Play (left) and Teens & Adults Trampoline Park, Sweeper & Rodeo Bull (right)',
    category: 'Trampoline & Action',
    icon: Zap,
    image: '/images/venue/playzone_master_layout.jpg',
  },
  {
    id: 14,
    title: 'Mechanical Rodeo Bull Challenge',
    subtitle: 'Thrilling spin and buck rodeo bull with multi-ring inflatable safety mattress',
    category: 'Trampoline & Action',
    icon: Zap,
    image: '/images/attractions/mechanical_bull.jpg',
  },
  {
    id: 15,
    title: 'Interactive AR Wall Projector',
    subtitle: 'Kids throw soft balls at dynamic animated game targets and digital creatures',
    category: 'Soft Play',
    icon: Baby,
    image: '/images/attractions/ar_wall_projector.jpg',
  },
  {
    id: 16,
    title: 'Magical Ball Pit & Ball Shower Volcano',
    subtitle: 'Continuous ball suction tubes erupting soft colorful balls into a vibrant pit',
    category: 'Soft Play',
    icon: Baby,
    image: '/images/attractions/ball_shower.jpg',
  },
  {
    id: 17,
    title: 'Indoor Sensory Sand Pit',
    subtitle: 'Clean sensory sand with mini diggers, scoops, dump trucks, and sandcastles',
    category: 'Soft Play',
    icon: Baby,
    image: '/images/attractions/sand_pit.jpg',
  },
  {
    id: 18,
    title: '2-Seater Egg VR Simulator',
    subtitle: 'Immersive 360° motion pod with wind effects, rollercoasters & space races',
    category: 'Gaming Zone',
    icon: Gamepad2,
    image: '/images/attractions/egg_vr_simulator.jpg',
  },
  {
    id: 19,
    title: 'Big Punch Boxer Power Challenge',
    subtitle: 'Test your punch power on heavy digital boxing arcade machine',
    category: 'Gaming Zone',
    icon: Gamepad2,
    image: '/images/attractions/big_punch_arcade.jpg',
  },
  {
    id: 20,
    title: 'AMA Illumination Classic Carousel',
    subtitle: 'Musical rotating carousel with warm LED bulbs and pastel carousel horses',
    category: 'Gaming Zone',
    icon: Sparkles,
    image: '/images/attractions/carousel_ride.jpg',
  },
]

const categories = [
  { id: 'all', label: 'All Photos', icon: Sparkles },
  { id: 'Building & Campus', label: 'Building & Campus', icon: Building2 },
  { id: 'Trampoline & Action', label: 'Trampoline & Action', icon: Zap },
  { id: 'Soft Play', label: 'Soft Play', icon: Baby },
  { id: 'Gaming Zone', label: 'Arcade & VR', icon: Gamepad2 },
  { id: 'Cafe & Garden', label: 'Cafe & Garden', icon: Utensils },
  { id: 'Birthday Parties', label: 'Party Hall', icon: PartyPopper },
]

export default function PhotoGallery() {
  const [activeTab, setActiveTab] = useState('all')
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null)

  const filteredPhotos = activeTab === 'all'
    ? galleryItems
    : galleryItems.filter(p => p.category === activeTab)

  // Keyboard navigation & Escape key support for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedPhotoIndex === null) return
      if (e.key === 'Escape') setSelectedPhotoIndex(null)
      if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length)
      }
      if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhotoIndex, filteredPhotos.length])

  return (
    <section id="gallery" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-900/60 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-sm">
            <Camera className="w-4 h-4" />
            <span>PLAYZONE PHOTO GALLERY</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
            Take a Peek Inside & Around <span className="text-[#FF5364]">Playzone Dhangadhi</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Real photos and architectural views of our climate-controlled arena, arcade lounges, party suites, and outdoor leisure grounds.
          </p>
        </div>

        {/* Filter Categories Pill Bar */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon
            const isActive = activeTab === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveTab(cat.id)
                  setSelectedPhotoIndex(null)
                }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold font-display flex items-center gap-2 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FF5364] text-white shadow-md shadow-rose-200 dark:shadow-none scale-105'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredPhotos.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedPhotoIndex(index)}
                className="group relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-md hover:shadow-xl cursor-pointer border-2 border-slate-100 dark:border-slate-800"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-white text-[11px] font-bold shadow-xs backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <h3 className="font-display font-bold text-base sm:text-lg leading-tight drop-shadow-sm">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 font-sans line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>

                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhotoIndex !== null && filteredPhotos[selectedPhotoIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setSelectedPhotoIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-900 rounded-[32px] overflow-hidden border-4 border-slate-700 shadow-2xl flex flex-col"
            >
              <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-black flex items-center justify-center">
                <img
                  src={filteredPhotos[selectedPhotoIndex].image}
                  alt={filteredPhotos[selectedPhotoIndex].title}
                  className="w-full h-full object-contain"
                />

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPhotoIndex((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedPhotoIndex((prev) => (prev + 1) % filteredPhotos.length)
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 hover:bg-[#FF5364] text-white flex items-center justify-center backdrop-blur-md transition-all cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                <button
                  onClick={() => setSelectedPhotoIndex(null)}
                  className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/70 hover:bg-[#FF5364] text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-t border-slate-800">
                <div>
                  <div className="text-xs text-slate-400 font-semibold mb-1">
                    Photo {selectedPhotoIndex + 1} of {filteredPhotos.length} • {filteredPhotos[selectedPhotoIndex].category}
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {filteredPhotos[selectedPhotoIndex].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-sans">
                    {filteredPhotos[selectedPhotoIndex].subtitle}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <WaveDivider 
        fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
