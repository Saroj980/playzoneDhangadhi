import React from 'react'
import { motion } from 'framer-motion'
import { PartyPopper, ArrowRight, CheckCircle2, Cake, Sparkles, Phone, Music, Crown, Utensils, Gamepad2 } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const partyFeatures = [
  { icon: Sparkles, iconBg: 'bg-purple-100 text-purple-600', title: 'Themed Balloon Arches', desc: 'Custom character and color themes for boys & girls.' },
  { icon: Crown, iconBg: 'bg-amber-100 text-amber-600', title: 'Dedicated Games Host', desc: 'Enthusiastic party host to run fun group games & dances.' },
  { icon: Utensils, iconBg: 'bg-orange-100 text-orange-600', title: 'Catered Party Food', desc: 'Delicious pizza platters, burgers, fries & cold juices.' },
  { icon: Gamepad2, iconBg: 'bg-sky-100 text-sky-600', title: 'Bonus Arcade Credits', desc: 'Every young party guest receives free arcade play credits.' },
]

export default function PartyEventPreview() {
  return (
    <section id="party-hall" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Visual Feature with Cutout */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[36px] overflow-hidden border-4 border-purple-300 dark:border-purple-800 shadow-2xl aspect-[4/3] bg-slate-900 group">
              <img 
                src="/images/birthday_party.jpg" 
                alt="Playzone Birthday Party Hall" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              
              {/* Mascot Overlay */}
              <div className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                <img 
                  src="/images/png/party_hero.png" 
                  alt="Sparky the Host" 
                  className="h-full w-auto object-contain transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 rounded-full bg-purple-600 text-white text-xs font-bold shadow-md flex items-center gap-2">
                  <PartyPopper className="w-3.5 h-3.5" />
                  <span>Sparky’s Celebration Suite</span>
                </span>
              </div>

              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-display font-bold text-2xl drop-shadow-md">
                  VIP Birthday Party Suite
                </h3>
                <p className="text-xs text-purple-200 font-sans mt-0.5">
                  Private suites, custom decor, food & unlimited fun
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Birthday Narrative & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-900/60 text-purple-700 dark:text-purple-400 text-xs font-bold uppercase tracking-wider shadow-sm">
                <PartyPopper className="w-4 h-4" />
                <span>UNFORGETTABLE BIRTHDAYS & EVENTS</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
                Celebrate Magic Moments at <span className="text-[#8B5CF6]">Playzone!</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                Make your child’s birthday the talk of the town! We take care of every detail: private hall reservation, vibrant balloon decoration, music and mic setup, games coordination, fresh food platters, and arcade passes for all the kids.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {partyFeatures.map((item, idx) => (
                <div 
                  key={idx} 
                  className="rounded-2xl p-4 border-2 border-purple-100 dark:border-purple-900/40 bg-purple-50/40 dark:bg-slate-800/60 flex items-start gap-3"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 shadow-xs ${item.iconBg}`}>
                    <item.icon className="w-5 h-5" strokeWidth={2.3} />
                  </div>
                  <div className="space-y-0.5">
                    <h4 className="font-display font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] sm:text-xs leading-relaxed font-sans">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book the VIP birthday suite.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-purple w-full sm:w-auto px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
              >
                <span>DISCUSS VIP BIRTHDAY SUITE</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to reserve a date for a birthday party.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-white w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700"
              >
                <ArrowRight className="w-4 h-4 text-[#8B5CF6]" />
                <span>BOOK NOW</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
