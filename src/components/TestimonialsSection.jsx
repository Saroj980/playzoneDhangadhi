import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Baby, Gamepad2, PartyPopper, ShieldCheck, Star, ChevronLeft, ChevronRight, Quote, CheckCircle2, MessageSquareQuote, Heart, Sparkles } from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'

const testimonials = [
  {
    id: 1,
    name: 'Rohan Shrestha',
    role: 'Father of 2 (Ages 4 & 7)',
    location: 'Hasanpur, Dhangadhi',
    quote: 'Playzone Dhangadhi is the best thing that ever happened for families here! My kids spent 3 straight hours in the soft play ball pit, while my wife and I enjoyed hot pizzas and cappuccino in peace. Spotless, air-conditioned, and caring staff!',
    rating: 5,
    avatarText: 'RS',
    avatarColor: 'bg-rose-500 text-white',
    tag: 'Soft Play & Family Dining',
    icon: Baby
  },
  {
    id: 2,
    name: 'Pooja Chaudhary',
    role: 'College Student & VR Gamer',
    location: 'Main Road, Dhangadhi',
    quote: 'The Egg VR motion simulator and PS5 multiplayer gaming lounge blew our minds! You actually feel the rollercoaster drops and turns. We traded our ticket points for a giant plushie. Super exciting weekend hangout with friends!',
    rating: 5,
    avatarText: 'PC',
    avatarColor: 'bg-sky-500 text-white',
    tag: 'Arcade & VR Arena',
    icon: Gamepad2
  },
  {
    id: 3,
    name: 'Anil & Sunita Joshi',
    role: 'Birthday Celebration Hosts',
    location: 'Chauraha, Dhangadhi',
    quote: 'We celebrated our son Aryan’s 8th birthday in the VIP party hall. From the custom balloon arch to the dedicated games host and fresh snacks, everything was 100% stress-free for us as parents. Every child left with huge smiles!',
    rating: 5,
    avatarText: 'AJ',
    avatarColor: 'bg-purple-500 text-white',
    tag: 'VIP Birthday Party Suite',
    icon: PartyPopper
  },
  {
    id: 4,
    name: 'Dr. Meena Bhatta',
    role: 'Mother & Pediatrician',
    location: 'Campus Road, Dhangadhi',
    quote: 'As a doctor, hygiene and child safety are my highest priorities. I was thoroughly impressed by Playzone’s daily foam sanitization, anti-slip sock rule, and safe rounded corner padding. Highly recommended for every parent in Kailali!',
    rating: 5,
    avatarText: 'MB',
    avatarColor: 'bg-emerald-500 text-white',
    tag: 'Hygiene & Safety Certified',
    icon: ShieldCheck
  }
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => setCurrentIndex(prev => (prev + 1) % testimonials.length)
  const prev = () => setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length)

  const activeReview = testimonials[currentIndex]

  return (
    <section id="testimonials" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#E9F7FC] dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FCE7F3] text-[#9D174D] border-2 border-[#EC4899]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#EC4899] rotate-[-1deg]"
          >
            <Heart className="w-4 h-4 fill-[#BE185D] text-[#BE185D]" />
            <span>LOCAL LOVE • OVER 10,000+ HAPPY FAMILIES</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Real Stories from <span className="text-[#FF5364]">Happy Parents!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            See what parents, teenagers, and party hosts across Kailali & Sudurpashchim say about their Playzone experience.
          </p>
        </div>

        {/* Featured Review Showcase (Khan Kids Bubbly Review Box with Duolingo Floating Badge) */}
        <div className="mt-12 sm:mt-14 max-w-4xl mx-auto relative">
          
          {/* Duolingo Floating Speech Bubble Sticker */}
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-1, 2, -1] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            className="absolute -top-4 right-2 sm:-right-4 z-20 pointer-events-none"
          >
            <span className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-2xl bg-[#FF5364] text-white border-2 border-white shadow-[0_4px_0_#b82e3d] text-[10px] sm:text-xs font-display font-black rotate-[2.5deg]">
              💬 100% Verified Local Reviews
            </span>
          </motion.div>

          <div className="rounded-[36px] bg-gradient-to-br from-rose-50 via-sky-50 to-amber-50 dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-800 p-6 sm:p-10 md:p-12 border-4 border-white dark:border-slate-700 shadow-2xl relative overflow-hidden">
            
            <Quote className="absolute top-6 right-8 w-24 h-24 text-slate-200 dark:text-slate-700/40 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="space-y-6 relative z-10"
              >
                {/* Rating Stars & Tag */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {[...Array(activeReview.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                    <span className="ml-2 font-display font-bold text-sm text-slate-800 dark:text-white">
                      5.0 / 5.0
                    </span>
                  </div>

                  <span className="px-4 py-1.5 rounded-full bg-white dark:bg-slate-900 text-xs font-bold text-[#FF5364] border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-2">
                    <activeReview.icon className="w-3.5 h-3.5 text-[#FF5364]" />
                    <span>{activeReview.tag}</span>
                  </span>
                </div>

                {/* Quote Text */}
                <blockquote className="font-display font-bold text-base sm:text-xl text-slate-800 dark:text-slate-100 leading-snug">
                  "{activeReview.quote}"
                </blockquote>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-700">
                  <div className={`w-14 h-14 rounded-full ${activeReview.avatarColor} font-display font-bold text-base flex items-center justify-center shadow-md shrink-0 border-2 border-white dark:border-slate-800`}>
                    {activeReview.avatarText}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{activeReview.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" title="Verified Parent" />
                    </h4>
                    <p className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {activeReview.role} • {activeReview.location}
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="mt-8 flex items-center justify-between pt-4 border-t border-slate-200/60 dark:border-slate-700">
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      i === currentIndex ? 'w-8 bg-[#FF5364]' : 'w-2.5 bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white flex items-center justify-center hover:bg-rose-50 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={next}
                  className="w-11 h-11 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white flex items-center justify-center hover:bg-rose-50 transition-colors shadow-sm cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Wave Transition into Awards Section (Pastel Lemon #FFF9D7) */}
      <WaveDivider 
        fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
