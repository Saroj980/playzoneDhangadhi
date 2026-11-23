import React from 'react'
import { motion } from 'framer-motion'
import { Compass, Sun, Building2, Utensils, Briefcase, Car, ArrowUpRight, Sparkles } from 'lucide-react'

const services = [
  {
    id: 1,
    icon: Compass,
    title: 'Guided Cultural Tours',
    description: 'Immerse yourself in UNESCO heritage sites, ancient souqs, world-class museums, and historic architecture with licensed expert guides.',
    badge: 'Cultural Heritage',
  },
  {
    id: 2,
    icon: Sun,
    title: 'Desert Safari Excursions',
    description: 'Experience high-thrill dune bashing in luxury 4x4 vehicles, camel rides, traditional Bedouin camps, and twilight desert banquets.',
    badge: 'Adventure',
  },
  {
    id: 3,
    icon: Building2,
    title: 'Coastal & City Excursions',
    description: 'Explore modern architectural marvels, waterfront promenades, luxury marinas, and vibrant cultural districts in comfort.',
    badge: 'Urban & Skyline',
  },
  {
    id: 4,
    icon: Utensils,
    title: 'Heritage & Culinary Journeys',
    description: 'Savor authentic regional gastronomy, private chef dining, spice market tours, and traditional coffee ceremonies.',
    badge: 'Gastronomy',
  },
  {
    id: 5,
    icon: Briefcase,
    title: 'Corporate Travel Support',
    description: 'Tailored VIP logistics, delegation management, conference support, executive transfers, and corporate group itineraries.',
    badge: 'Corporate',
  },
  {
    id: 6,
    icon: Car,
    title: 'Luxury Chauffeur Transportation',
    description: 'Travel effortlessly with our fleet of premium Mercedes-Benz luxury sedans, SUVs, and dedicated private drivers.',
    badge: 'Premium Transport',
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-[#F9FAFB] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tailored Travel Experiences</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Our Signature <span className="text-gradient-primary">Services</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl font-sans">
              Designed around authentic cultural immersion, luxury comfort, and seamless local hospitality.
            </p>
          </div>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-soft-md hover:shadow-soft-lg hover:border-[#F1592A]/40 transition-all duration-300 relative group flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-13 h-13 rounded-2xl bg-[#FFF2EE] border border-[#F1592A]/20 flex items-center justify-center text-[#F1592A] group-hover:scale-105 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>

                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                      {service.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight group-hover:text-[#F1592A] transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 group-hover:text-[#F1592A] transition-colors flex items-center gap-1">
                    <span>Learn More About This Service</span>
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-[#F1592A] group-hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
