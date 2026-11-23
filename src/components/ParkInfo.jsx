import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ShieldCheck, Navigation, Sparkles } from 'lucide-react'

export default function ParkInfo() {
  return (
    <section id="location" className="py-16 md:py-24 bg-slate-100/60 border-t border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Us In Dhangadhi</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Location & <span className="text-gradient-heading">Contact Details</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-sans">
            We look forward to welcoming you to Playzone Dhangadhi. Plan your trip below.
          </p>
        </div>

        {/* Location & Contact Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Contact & Details Card */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-md space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white flex items-center justify-center">
                  <img src="/logo/playzone.jpeg" alt="Playzone Dhangadhi Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 leading-none">
                    PLAY ZONE DHANGADI
                  </h3>
                  <span className="text-xs font-semibold text-rose-600">Amusement & VR Arena</span>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Address</div>
                    <div className="text-slate-600 text-xs">Dhangadhi- 03, Kailali District, Sudurpashchim Province, Nepal</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Phone & Inquiries</div>
                    <div className="text-slate-600 text-xs">+977 9761811558</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Mail className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Email Contact</div>
                    <div className="text-slate-600 text-xs">info@playzonedhangadhi.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-sm">
                  <Clock className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Daily Open Hours</div>
                    <div className="text-slate-600 text-xs">Mon – Fri: 10:00 AM – 9:00 PM | Sat – Sun: 9:00 AM – 10:30 PM</div>
                  </div>
                </div>
              </div>

            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center gap-3">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-xl font-display text-xs font-bold uppercase tracking-wider text-white bg-rose-500 hover:bg-rose-600 shadow-sm shadow-rose-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Navigation className="w-4 h-4" />
                <span>Open In Google Maps</span>
              </a>
            </div>

          </div>

          {/* Interactive Map Visual Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 shadow-md p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Map & Landmark Preview</span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Free On-Site Parking</span>
                </span>
              </div>

              {/* Map Placeholder Card */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 opacity-80" />
                
                <div className="relative z-10 text-center p-6 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-500/30 animate-bounce">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-display text-lg font-bold text-slate-900">Playzone Dhangadhi Park</div>
                    <div className="text-xs text-slate-600 font-medium">Dhangadhi- 03, Kailali, Nepal</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Park Guidelines Grid */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-rose-500" />
                  <span>Climate-Controlled</span>
                </div>
                <div className="text-slate-500">Air-conditioned indoor game arena</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                  <span>Food & Refreshments</span>
                </div>
                <div className="text-slate-500">In-park cafe and lounge dining</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
