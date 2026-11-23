import React from 'react'
import { motion } from 'framer-motion'
import { Utensils, CheckCircle2, ArrowRight, Sparkles, Star, Coffee, Pizza, Flame } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const diningHighlights = [
  { icon: Pizza, iconBg: 'bg-rose-100 text-rose-600', title: 'Stone-Oven Pizzas & Burgers', desc: 'Freshly baked pizzas, crispy burgers & golden fries made to order.' },
  { icon: Flame, iconBg: 'bg-amber-100 text-amber-600', title: 'Nepalese & Multi-Cuisine', desc: 'Hot steamed momos, chowmein, and delicious family sharing platters.' },
  { icon: Coffee, iconBg: 'bg-sky-100 text-sky-600', title: 'Fresh Mocktails & Shakes', desc: 'Chilled fruit mocktails, creamy thick milkshakes & barista coffee.' },
  { icon: Sparkles, iconBg: 'bg-emerald-100 text-emerald-600', title: '100% Hygienic Kitchen', desc: 'Prepared in a spotless, certified food-grade air-conditioned kitchen.' },
]

export default function RestaurantPreview() {
  return (
    <section id="restaurant" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Visual Feature with Cutout */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[36px] overflow-hidden border-4 border-amber-300 dark:border-amber-800 shadow-2xl aspect-[4/3] bg-slate-900 group">
              <img 
                src="/images/family_dining.jpg" 
                alt="Playzone Family Restaurant" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              
              {/* Mascot Overlay */}
              <div className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                <img 
                  src="/images/png/dining_hero.png" 
                  alt="Chef Bella" 
                  className="h-full w-auto object-contain transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold shadow-md flex items-center gap-2">
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Chef Bella’s Kitchen</span>
                </span>
              </div>

              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-display font-bold text-2xl drop-shadow-md">
                  Family Feast Restaurant & Cafe
                </h3>
                <p className="text-xs text-amber-200 font-sans mt-0.5">
                  Fresh meals, hot snacks & sweet treats
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Restaurant Description & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-400 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Utensils className="w-4 h-4" />
                <span>FRESH • DELICIOUS • FAMILY-FRIENDLY</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
                Mouthwatering Bites for the <span className="text-[#FFB800]">Whole Family!</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                Take a break between gaming sessions or soft play adventures! Our in-house cafe serves freshly cooked multi-cuisine delicacies, stone-oven pizzas, refreshing beverages, and kid combos in a relaxed, air-conditioned dining lounge.
              </p>
            </div>

            {/* Highlights Grid with Tactile Check Boxes */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {diningHighlights.map((item, idx) => (
                <div 
                  key={idx} 
                  className="rounded-2xl p-4 border-2 border-amber-100 dark:border-amber-900/40 bg-amber-50/40 dark:bg-slate-800/60 flex items-start gap-3"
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
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss family combo passes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-gold w-full sm:w-auto px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
              >
                <span>DISCUSS COMBO PASSES</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to reserve a table at the restaurant.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-white w-full sm:w-auto px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700"
              >
                <ArrowRight className="w-4 h-4 text-amber-500" />
                <span>BOOK TABLE NOW</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
