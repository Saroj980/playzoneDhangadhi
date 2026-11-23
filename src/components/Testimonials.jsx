import React from 'react'
import { motion } from 'framer-motion'
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react'

const testimonials = [
  {
    name: 'Rohan Shrestha',
    role: 'Parent & Local Resident',
    review: 'Playzone Dhangadhi is exactly what our city needed. The Ferris wheel views at sunset are stunning, and my kids loved the soft play zone. Super clean and safe!',
    rating: 5,
    tag: 'Family Visit',
  },
  {
    name: 'Pooja Chaudhary',
    role: 'College Student & VR Gamer',
    review: 'The Egg VR Arena is insane! Moving seats and haptic feedback make you feel like you are actually flying. Definitely bringing all my friends back every weekend.',
    rating: 5,
    tag: 'VR Enthusiast',
  },
  {
    name: 'Anil & Sunita Joshi',
    role: 'Birthday Event Hosts',
    review: 'We hosted our son’s 10th birthday party at the VIP suite. The Playzone team handled the cake, food, and ride passes smoothly. Unbeatable experience!',
    rating: 5,
    tag: 'Birthday Party',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-slate-100/60 border-y border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-sm">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Visitor Reviews</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
            Loved By <span className="text-gradient-heading">Visitors & Families</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base font-sans">
            Hear what parents, youth, and event hosts say about their experience at Playzone Dhangadhi.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-rose-500 fill-rose-500" />
                    ))}
                  </div>

                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider border border-slate-200">
                    {item.tag}
                  </span>
                </div>

                <p className="text-slate-700 text-sm leading-relaxed italic font-sans">
                  "{item.review}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-slate-900 text-base">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {item.role}
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
