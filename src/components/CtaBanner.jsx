import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Check, CheckCircle2, Sparkles, ArrowRight, Ticket, Calendar, PartyPopper, MessageCircle } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

export default function CtaBanner() {
  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#EBF9FF] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Khan Kids Style Final CTA Container */}
        <div className="relative rounded-[40px] bg-white dark:bg-slate-800 p-8 sm:p-14 text-slate-900 dark:text-white shadow-[0_20px_50px_rgba(10,42,102,0.08)] border-4 border-white dark:border-slate-700 overflow-hidden">
          
          {/* Whimsical Background Blobs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-100/60 dark:bg-rose-900/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/60 dark:bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FFE4E6] text-[#BE123C] border-2 border-[#F43F5E]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#F43F5E] rotate-[-1deg]"
              >
                <PartyPopper className="w-4 h-4 text-[#E11D48]" />
                <span>LET'S START PLAYING TODAY!</span>
              </motion.div>

              <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
                Ready for an Unforgettable <span className="text-[#FF5364]">Day of Family Fun?</span>
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Step inside Dhangadhi's climate-controlled wonderland! 50+ next-gen arcade & VR games, 100% padded toddler soft play, fresh stone-baked pizzas, and stress-free birthday suites await you.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                {['Free Entry For Parents', '100% Padded Safety Certified', 'Playcard Credits Never Expire', 'Free Guarded Parking'].map((b, i) => (
                  <div key={i} className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Buttons (Khan Kids 3D Tactile Buttons) */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center justify-center lg:items-end gap-3.5 relative">
              
              {/* Duolingo Floating Character Mascot Cutout popping from side */}
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
                transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
                className="hidden xl:block absolute -top-24 -right-8 h-32 w-auto pointer-events-none filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.35)]"
              >
                <img 
                  src="/images/png/party_hero.png" 
                  alt="Celebration Mascot" 
                  className="h-full w-auto object-contain"
                />
              </motion.div>
              <Link
                to="/packages"
                className="btn-3d btn-3d-primary w-full sm:w-auto px-8 py-4 text-sm font-bold tracking-wide flex items-center justify-center gap-2.5 shadow-xl"
              >
                <Ticket className="w-4 h-4" />
                <span>EXPLORE PACKAGES & PASSES</span>
              </Link>

              <a
                href={getWhatsAppUrl('Hello Playzone Dhangadhi! I want to book a visit or passes for my family.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-mint w-full sm:w-auto px-8 py-4 text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md text-white"
              >
                <ArrowRight className="w-4 h-4" />
                <span>BOOK NOW</span>
              </a>

              <Link
                to="/parties"
                className="btn-3d btn-3d-gold w-full sm:w-auto px-8 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
              >
                <PartyPopper className="w-4 h-4" />
                <span>BOOK BIRTHDAY SUITE</span>
              </Link>
            </div>

          </div>

        </div>

      </div>

      {/* Signature Wave Transition into Deep Navy Footer (#0A2A66) */}
      <WaveDivider 
        fillColor="text-[#0A2A66] dark:text-[#070A11]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
