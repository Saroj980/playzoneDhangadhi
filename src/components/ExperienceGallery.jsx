import React from 'react'
import { motion } from 'framer-motion'
import { Camera, Sparkles, MapPin } from 'lucide-react'

const galleryItems = [
  {
    id: 1,
    title: 'Twilight Over Desert Dunes',
    category: 'Desert Safari',
    location: 'Inland Sea',
    image: '/logo/playzone.jpeg',
    size: 'lg:col-span-2 lg:row-span-2',
  },
  {
    id: 2,
    title: 'Katara Amphitheatre Architecture',
    category: 'Culture',
    location: 'Cultural Village',
    image: '/logo/playzone.jpeg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 3,
    title: 'Souq Waqif Lantern Alleys',
    category: 'Heritage',
    location: 'Old Town',
    image: '/logo/playzone.jpeg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 4,
    title: 'Waterfront Skyline Cruise',
    category: 'Excursion',
    location: 'Doha Bay',
    image: '/logo/playzone.jpeg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
  {
    id: 5,
    title: 'Traditional Coffee Ceremony',
    category: 'Hospitality',
    location: 'Cultural Quarter',
    image: '/logo/playzone.jpeg',
    size: 'lg:col-span-1 lg:row-span-1',
  },
]

export default function ExperienceGallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-slate-100/60 border-y border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Moments</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Experience <span className="text-gradient-primary">Moments</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-sans">
            Capturing the spirit of desert adventures, architectural marvels, and cultural heritage.
          </p>
        </div>

        {/* Masonry-Style Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-md hover:shadow-soft-lg overflow-hidden group cursor-pointer relative min-h-[260px] flex flex-col justify-end"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

              <div className="relative z-10 p-6 space-y-1 text-white">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F1592A] text-white text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-slate-200">
                    <MapPin className="w-3 h-3 text-[#F1592A]" />
                    <span>{item.location}</span>
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold text-white tracking-tight pt-1">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
