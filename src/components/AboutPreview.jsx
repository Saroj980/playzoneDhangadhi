import React from 'react'
import { motion } from 'framer-motion'
import { Compass, ArrowRight, ShieldCheck, Heart, Sparkles } from 'lucide-react'

export default function AboutPreview() {
  return (
    <section id="about" className="py-20 md:py-28 bg-slate-100/60 border-y border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Story Description */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
              <Compass className="w-3.5 h-3.5" />
              <span>Our Brand Philosophy</span>
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Crafting Memorable Stories Through <span className="text-gradient-primary">Authentic Travel</span>
            </h2>

            <p className="text-slate-600 text-base leading-relaxed font-sans">
              Founded on the principles of cultural reverence, luxury comfort, and meticulous attention to detail, Aura Journeys connects global travelers with extraordinary landscapes and heritage destinations.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed font-sans">
              Our team of veteran travel architects and licensed local guides collaborate to design immersive journeys that celebrate history, gastronomy, architecture, and natural wonders without compromise.
            </p>

            <div className="pt-4 flex items-center gap-4">
              <motion.a
                href="#destinations"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className="px-7 py-3.5 rounded-2xl bg-[#F1592A] hover:bg-[#D9481B] font-display text-xs font-bold uppercase tracking-wider text-white shadow-glow-primary transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>Read Our Full Story</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          {/* Right Column: Highlight Mission Card */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-slate-200/90 shadow-soft-md space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF2EE] border border-[#F1592A]/20 flex items-center justify-center text-[#F1592A]">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 leading-none">
                  Our Mission
                </h3>
                <span className="text-xs text-slate-500 font-medium">Excellence in Destination Management</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium space-y-2">
              <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F1592A]" />
                <span>Sustainable & Respectful Tourism</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We prioritize environmental responsibility, community partnership, and preservation of local heritage across every itinerary we manage.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="font-display font-bold text-2xl text-slate-900">100%</div>
                <div className="text-[11px] text-slate-500 font-medium">Customized Itineraries</div>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="font-display font-bold text-2xl text-slate-900">24/7</div>
                <div className="text-[11px] text-slate-500 font-medium">Guest Assistance</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
