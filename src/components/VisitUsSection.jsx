import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, 
  Phone, 
  Clock, 
  Navigation, 
  ShieldCheck, 
  Mail, 
  Globe,
  Wind, 
  Users, 
  Utensils, 
  Car, 
  Sparkles, 
  Building2, 
  ExternalLink,
  Camera,
  Layers
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const venueAmenities = [
  {
    icon: Wind,
    title: 'Central Air Conditioning',
    desc: 'Fully climate-controlled indoor arena',
    color: 'text-[#FF5364]',
    iconContainer: 'bg-rose-100 dark:bg-rose-900/60 text-[#FF5364]',
    bg: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/50',
  },
  {
    icon: Users,
    title: 'Family & Group Friendly',
    desc: 'Spacious party suites & dining lounges',
    color: 'text-sky-600',
    iconContainer: 'bg-sky-100 dark:bg-sky-900/60 text-sky-600',
    bg: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-900/50',
  },
  {
    icon: Car,
    title: 'Free Vehicle Parking',
    desc: 'Guarded parking for bikes & cars',
    color: 'text-emerald-600',
    iconContainer: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600',
    bg: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900/50',
  },
  {
    icon: Utensils,
    title: 'In-House Cafe & Restaurant',
    desc: 'Fresh multi-cuisine meals & snacks',
    color: 'text-amber-600',
    iconContainer: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/50',
  },
]

const venuePhotos = [
  {
    id: 'ai-facade',
    name: 'Front Facade & Plaza',
    subtitle: 'Completed entrance plaza with landscaped promenade',
    image: '/images/venue/ai_beautified_facade.jpg',
    tag: 'Architectural Facade'
  },
  {
    id: 'real-day',
    name: 'Real Building (Day)',
    subtitle: 'Actual physical building with 3D colorful letters in Dhangadhi',
    image: '/images/venue/real_building_day_enhanced.jpg',
    tag: 'Real Venue'
  },
  {
    id: 'overview-aerial',
    name: 'Aerial Masterplan',
    subtitle: 'Complete grounds showing building, pool, parking & gate',
    image: '/images/venue/overview_aerial_enhanced.jpg',
    tag: 'Aerial Overview'
  },
  {
    id: 'gate',
    name: 'Grand Welcome Gate',
    subtitle: 'Illuminated stone & timber portal at Dhangadhi- 03',
    image: '/images/venue/overview_gate_enhanced.jpg',
    tag: 'Main Gate'
  },
  {
    id: 'pool',
    name: 'Resort Swimming Pool',
    subtitle: 'Outdoor leisure pool with sun loungers & umbrellas',
    image: '/images/venue/overview_pool_enhanced.jpg',
    tag: 'Pool & Lounge'
  }
]

export default function VisitUsSection({ waveFill = "text-[#EBF9FF] dark:text-[#0B0F19]" }) {
  const [activeTab, setActiveTab] = useState('photos') // 'photos' | 'map'
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)

  const currentPhoto = venuePhotos[activePhotoIndex]

  return (
    <section id="visit-us" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-900/60 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-sm">
            <MapPin className="w-4 h-4" />
            <span>HOW TO FIND US IN DHANGADHI</span>
          </div>

          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
            Plan Your Visit to <span className="text-[#FF5364]">Playzone Dhangadhi!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Located on Dhangadhi- 03, Kailali, Nepal. Explore our real building overview, grounds, and live interactive directions.
          </p>
        </div>

        {/* 2-Column Info & Venue Showcase Grid */}
        <div className="mt-12 sm:mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact & Hours Card */}
          <div className="lg:col-span-5 rounded-[36px] bg-slate-50 dark:bg-slate-800/90 p-7 sm:p-9 border-4 border-slate-200 dark:border-slate-700 shadow-xl flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              
              {/* Playzone Logo Brand Header */}
              <div className="flex items-center gap-4">
                <div className="h-16 w-auto shrink-0">
                  <img 
                    src="/logo/playzone_logo.png" 
                    alt="Playzone Dhangadhi" 
                    className="h-full w-auto object-contain filter drop-shadow-md"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#0A2A66] leading-tight">
                    PLAY ZONE DHANGADHI
                  </h3>
                  <span className="text-xs font-bold text-[#FF5364] block">
                    WHERE FUN MEETS ADVENTURE!
                  </span>
                  <span className="text-[11px] text-slate-500 font-semibold block">
                    Indoor Play • Parties • Events • Cafe
                  </span>
                </div>
              </div>

              {/* Detailed Contact List */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-rose-100 dark:bg-rose-950/60 text-[#FF5364] flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-rose-200/50">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Location</div>
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                      Dhangadhi- 03, Kailali, Nepal
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-sky-100 dark:bg-sky-950/60 text-sky-500 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-sky-200/50">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
                      <span>Operating Hours</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                      Mon – Sun: 10:00 AM – 10:00 PM
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-amber-200/50">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Direct Phone Desk</div>
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                      <a href="tel:+9779761811558" className="hover:text-[#FF5364] transition-colors">
                        +977 9761811558
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-purple-200/50">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Email Inquiries</div>
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                      <a href="mailto:info@playzonedhangadhi.com" className="hover:text-[#FF5364] transition-colors">
                        info@playzonedhangadhi.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-emerald-200/50">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-slate-400">Official Website</div>
                    <div className="font-display font-bold text-sm text-slate-800 dark:text-slate-100">
                      <a 
                        href="https://www.playzonedhangadhi.com.np" 
                        target="_blank" 
                        rel="noreferrer"
                        className="hover:text-[#FF5364] transition-colors"
                      >
                        www.playzonedhangadhi.com.np
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to plan a visit and book passes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-mint w-full sm:flex-1 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2 text-white"
              >
                <span>BOOK NOW</span>
              </a>
              <a
                href="https://maps.google.com/?q=Dhangadhi+Nepal"
                target="_blank"
                rel="noreferrer"
                className="btn-3d btn-3d-secondary w-full sm:flex-1 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Venue Showcase & Google Map */}
          <div className="lg:col-span-7 space-y-5 flex flex-col justify-between">
            
            {/* View Switcher Tabs (Photos vs Map) */}
            <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('photos')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'photos'
                      ? 'bg-white dark:bg-slate-700 text-[#0A2A66] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Camera className="w-3.5 h-3.5 text-[#FF5364]" />
                  <span>Real Building & Campus Tour</span>
                </button>
                <button
                  onClick={() => setActiveTab('map')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                    activeTab === 'map'
                      ? 'bg-white dark:bg-slate-700 text-[#0A2A66] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5 text-sky-500" />
                  <span>Google Map Directions</span>
                </button>
              </div>

              <span className="hidden sm:inline-block text-[11px] font-semibold text-slate-400 px-3">
                Dhangadhi- 03, Kailali
              </span>
            </div>

            {/* Content Display Area (Tabbed) */}
            <div className="rounded-[36px] overflow-hidden border-4 border-slate-200 dark:border-slate-700 shadow-xl bg-slate-900 min-h-[350px] relative flex flex-col">
              {activeTab === 'photos' ? (
                <div className="relative h-full flex-1 flex flex-col justify-between">
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <motion.img
                      key={currentPhoto.image}
                      src={currentPhoto.image}
                      alt={currentPhoto.name}
                      initial={{ opacity: 0.8 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

                    {/* Tag badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-bold shadow-md flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#FF5364]" />
                        <span>{currentPhoto.tag}</span>
                      </span>
                    </div>

                    {/* Caption */}
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h4 className="font-display font-bold text-lg leading-snug drop-shadow-sm">
                        {currentPhoto.name}
                      </h4>
                      <p className="text-xs text-slate-200 font-sans line-clamp-1">
                        {currentPhoto.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Thumbnails Bar */}
                  <div className="p-3 bg-slate-900 grid grid-cols-5 gap-2 border-t border-slate-800">
                    {venuePhotos.map((p, idx) => (
                      <button
                        key={p.id}
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`rounded-xl overflow-hidden aspect-[16/10] border-2 transition-all cursor-pointer ${
                          activePhotoIndex === idx
                            ? 'border-[#FF5364] ring-2 ring-rose-400 scale-102'
                            : 'border-slate-700 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                /* Interactive Map Embed */
                <div className="h-full min-h-[350px] relative">
                  <iframe
                    title="Playzone Dhangadhi Location Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.748123984534!2d80.5841459!3d28.6946766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a1ac0b2a8d3e91%3A0x7d6b38c238b7d!2sMain%20St%2C%20Dhangadhi!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
                    width="100%"
                    height="100%"
                    className="w-full h-full min-h-[350px] border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-1.5 backdrop-blur-sm">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5364]" />
                      <span>Dhangadhi- 03, Kailali</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 4 Amenities Pills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {venueAmenities.map((am, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-2xl border-2 ${am.bg} flex flex-col items-center text-center justify-center space-y-2`}
                >
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-2xs ${am.iconContainer}`}>
                    <am.icon className="w-5 h-5" strokeWidth={2.3} />
                  </div>
                  <span className="font-display font-bold text-xs text-slate-800 dark:text-white leading-tight">
                    {am.title}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {am.desc}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Wave Transition into Final CTA Banner (Soft Sky #EBF9FF) */}
      <WaveDivider 
        fillColor={waveFill} 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
