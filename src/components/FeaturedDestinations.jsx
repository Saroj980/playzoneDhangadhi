import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, ArrowUpRight, Sparkles, Compass } from 'lucide-react'

const destinations = [
  {
    id: 1,
    name: 'Souq Waqif & Old Town',
    location: 'Doha, Qatar',
    tag: 'Cultural Heritage',
    description: 'Wander through fragrant spice alleys, traditional artisan workshops, falcon markets, and historic mud-rendered architecture.',
    image: '/logo/playzone.jpeg',
  },
  {
    id: 2,
    name: 'Khor Al Adaid Inland Sea',
    location: 'Southern Dunes',
    tag: 'UNESCO Natural Reserve',
    description: 'One of the rare places in the world where towering desert sand dunes meet the turquoise waters of the sea.',
    image: '/logo/playzone.jpeg',
  },
  {
    id: 3,
    name: 'Katara Cultural Village',
    location: 'Coastal District',
    tag: 'Art & Architecture',
    description: 'A grand waterfront cultural complex featuring amphitheatres, art galleries, pigeon towers, and international dining.',
    image: '/logo/playzone.jpeg',
  },
  {
    id: 4,
    name: 'The Pearl Island & Marina',
    location: 'Porto Arabia',
    tag: 'Luxury Promenade',
    description: 'A Mediterranean-style artificial island renowned for luxury yachts, designer boutiques, and waterfront cafes.',
    image: '/logo/playzone.jpeg',
  },
]

export default function FeaturedDestinations() {
  return (
    <section id="destinations" className="py-20 md:py-28 bg-slate-100/60 border-y border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
              <Compass className="w-3.5 h-3.5" />
              <span>Explore Top Destinations</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Featured <span className="text-gradient-primary">Destinations</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl font-sans">
              Discover iconic landmarks, natural wonders, and historic quarters across the region.
            </p>
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {destinations.map((dest) => (
            <motion.div
              key={dest.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-md hover:shadow-soft-lg overflow-hidden group cursor-pointer flex flex-col justify-between"
            >
              {/* Image Container with Zoom Effect */}
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-100 border-b border-slate-200">
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {dest.tag}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-slate-200 font-semibold mb-1">
                    <MapPin className="w-3.5 h-3.5 text-[#F1592A]" />
                    <span>{dest.location}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Description & Action Footer */}
              <div className="p-6 space-y-4">
                <p className="text-slate-600 text-sm leading-relaxed font-sans">
                  {dest.description}
                </p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 group-hover:text-[#F1592A] transition-colors flex items-center gap-1">
                    <span>Explore Destination Guide</span>
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-[#F1592A] group-hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
