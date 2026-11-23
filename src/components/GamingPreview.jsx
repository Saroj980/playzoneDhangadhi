import React from 'react'
import { motion } from 'framer-motion'
import { Gamepad2, ArrowRight, Zap, CheckCircle2, Trophy, Sparkles, Gift } from 'lucide-react'

const gamingPoints = [
  { icon: Gamepad2, iconBg: 'bg-rose-100 text-rose-600', title: '50+ Arcade Cabinets', desc: 'Air hockey, hoop shootouts, driving rigs & retro classics.' },
  { icon: Zap, iconBg: 'bg-amber-100 text-amber-600', title: 'Egg VR Motion Rides', desc: 'Immersive 2-seater VR simulator with dynamic motion.' },
  { icon: Trophy, iconBg: 'bg-sky-100 text-sky-600', title: 'PS5 & Xbox Lounges', desc: 'High-speed multiplayer esports with comfortable gamer chairs.' },
  { icon: Gift, iconBg: 'bg-purple-100 text-purple-600', title: 'Ticket Prize Counter', desc: 'Redeem electronic ticket points for gadgets, plushies & toys.' },
]

export default function GamingPreview() {
  return (
    <section id="gaming" className="relative pt-10 sm:pt-12 pb-12 sm:pb-14 bg-white dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Gaming Narrative */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-900/60 text-[#FF5364] text-xs font-bold uppercase tracking-wider shadow-sm">
                <Gamepad2 className="w-4 h-4" />
                <span>NON-STOP ARCADE & VR EXCITEMENT</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-slate-900 dark:text-white leading-tight">
                Level Up at Dhangadhi’s <span className="text-[#FF5364]">Gaming Arena!</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                Step into a world of competitive esports and arcade classics! Challenge your buddies on PlayStation 5 and Xbox consoles, take a ride on our Egg VR 2-seater motion simulator, test your skills at basketball shootouts, and earn tickets for big prize redemption.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid sm:grid-cols-2 gap-3.5">
              {gamingPoints.map((item, idx) => (
                <div 
                  key={idx} 
                  className="rounded-2xl p-4 border-2 border-rose-100 dark:border-rose-900/40 bg-rose-50/40 dark:bg-slate-800/60 flex items-start gap-3"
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

            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#packages"
                className="btn-3d btn-3d-primary px-8 py-3.5 text-xs sm:text-sm font-bold tracking-wide flex items-center gap-2 shadow-md"
              >
                <span>EXPLORE ARCADE & VR PASSES</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Visual Area with Cutout */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="relative rounded-[36px] overflow-hidden border-4 border-rose-300 dark:border-rose-800 shadow-2xl aspect-[4/3] bg-slate-900 group">
              <img 
                src="/images/gaming_zone.jpg" 
                alt="Playzone Arcade & Gaming Arena" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              
              {/* Mascot Overlay */}
              <div className="absolute bottom-2 right-4 h-36 sm:h-44 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
                <img 
                  src="/images/png/gaming_hero.png" 
                  alt="Dash the Gamer" 
                  className="h-full w-auto object-contain transform group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 rounded-full bg-[#FF5364] text-white text-xs font-bold shadow-md flex items-center gap-2">
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>Dash’s Battle Arena</span>
                </span>
              </div>

              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-display font-bold text-2xl drop-shadow-md">
                  50+ Consoles & VR Rides
                </h3>
                <p className="text-xs text-rose-200 font-sans mt-0.5">
                  Play, win electronic tickets & collect awesome prizes
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
