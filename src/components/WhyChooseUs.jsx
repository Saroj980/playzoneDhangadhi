import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, ShieldCheck, Award, Users, HeartHandshake, Sparkles } from 'lucide-react'

const differentiators = [
  {
    title: 'Licensed Local Experts & Guides',
    description: 'Our certified tour directors bring decades of local history, cultural heritage, and insider access to every journey.',
  },
  {
    title: 'Multilingual Support Team',
    description: 'Fluent assistance in English, Arabic, French, German, Spanish, and regional languages for global guest comfort.',
  },
  {
    title: 'Bespoke Curated Experiences',
    description: 'Handcrafted itineraries tailored precisely around your private interests, schedule, and preferred travel pace.',
  },
  {
    title: 'Transparent & Honest Communication',
    description: 'Clear expectations, zero hidden clauses, and direct guest communication from arrival through departure.',
  },
  {
    title: 'Safety-First Operational Standards',
    description: 'Rigorous vehicle maintenance, licensed professional chauffeurs, and comprehensive emergency protocols.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-[#F9FAFB] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-soft-lg p-4 group">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img 
                  src="/logo/playzone.jpeg" 
                  alt="Aura Journeys Excellence" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="text-xs font-semibold text-[#F07CA1] uppercase tracking-wider">Unmatched Hospitality</div>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">Authentic Cultural Access</h3>
                </div>
              </div>

              {/* Floating Badge Card */}
              <motion.div
                initial={{ y: 0 }}
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-slate-200 shadow-soft-lg flex items-center gap-4 hidden sm:flex z-20"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF2EE] border border-[#F1592A]/20 flex items-center justify-center text-[#F1592A] shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-slate-900 text-sm">Award-Winning Brand</div>
                  <div className="text-xs text-slate-500 font-medium">Recognized for Travel Excellence</div>
                </div>
              </motion.div>

            </div>
          </div>

          {/* Right Column: Differentiators Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Why Choose Aura Journeys</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
                Setting The Standard In <span className="text-gradient-primary">Destination Excellence</span>
              </h2>
              <p className="text-slate-600 text-sm md:text-base font-sans">
                We combine deep-rooted local heritage with international hospitality standards to create seamless travel experiences.
              </p>
            </div>

            {/* Differentiators List */}
            <div className="space-y-4">
              {differentiators.map((diff, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft-sm hover:border-[#F1592A]/30 transition-all flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#FFF2EE] border border-[#F1592A]/20 flex items-center justify-center text-[#F1592A] shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-base">
                      {diff.title}
                    </h4>
                    <p className="text-slate-600 text-xs leading-relaxed font-sans mt-0.5">
                      {diff.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
