import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Gamepad2, Award, Sparkles, PartyPopper, HeartHandshake, ArrowUpRight, CheckCircle2, Ticket } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const zoneCards = [
  {
    id: 'coasters',
    category: 'Thrill Rides',
    title: 'Mega Roller Coaster & High-Speed Loops',
    description: 'Feel the rush with high-speed drops, 360-degree inversions, and spectacular views across Dhangadhi.',
    icon: Flame,
    badgeText: 'Top Thrill',
    isPrimary: true,
    highlights: ['360° Inversion Loops', 'Height Req: 120cm+', 'Fast-Track Lane'],
  },
  {
    id: 'vr-hub',
    category: 'Virtual Reality',
    title: 'Egg VR Arena & Motion Simulators',
    description: 'Immerse yourself in futuristic virtual worlds with Egg VR 2-seater motion simulator pods, 360° VR headsets, and dynamic feedback.',
    icon: Gamepad2,
    badgeText: 'Next-Gen VR',
    isPrimary: false,
    highlights: ['50+ VR Scenarios', 'Full Haptic Seats', 'Multiplayer Squads'],
  },
  {
    id: 'arcade-prizes',
    category: 'Arcade Gaming',
    title: 'Tournament Arcade & Prize Redemption',
    description: 'Test your reflexes on basketball hoops, claw machines, air hockey, and redeem tickets for exclusive prizes.',
    icon: Award,
    badgeText: 'Win Prizes',
    isPrimary: true,
    highlights: ['Instant Ticket Count', 'Giant Plush Toys', 'Digital Leaderboards'],
  },
  {
    id: 'bumper-cars',
    category: 'Family Fun',
    title: 'Family Bumper Cars & Carnival Booths',
    description: 'Clash and spin in our neon-lit bumper car arena, complete with festive music and classic carnival games.',
    icon: Sparkles,
    badgeText: 'All Ages',
    isPrimary: false,
    highlights: ['Rubber Cushion Cars', 'Neon LED Arena', 'Safe Power Grid'],
  },
  {
    id: 'party-suite',
    category: 'Events & Parties',
    title: 'VIP Birthday Suites & Celebration Hall',
    description: 'Host unforgettable birthday parties, corporate events, and celebrations with dedicated hosts and catering.',
    icon: PartyPopper,
    badgeText: 'Private Booking',
    isPrimary: true,
    highlights: ['Private Party Suite', 'Custom Cake & Food', 'Unlimited Ride Pass'],
  },
  {
    id: 'kids-zone',
    category: 'Junior Arena',
    title: 'Kids Soft Play World & Trampolines',
    description: 'A safe, padded wonderland featuring ball pits, foam blocks, slide towers, and mini trampoline arenas.',
    icon: HeartHandshake,
    badgeText: 'Junior Safe',
    isPrimary: false,
    highlights: ['Padded Foam Safety', 'Toddler Ball Pits', 'Supervised Staff'],
  },
]

const categories = ['All Zones', 'Thrill Rides', 'Virtual Reality', 'Arcade Gaming', 'Family Fun', 'Events & Parties']

export default function ZonesGrid() {
  const [selectedCategory, setSelectedCategory] = useState('All Zones')

  const filteredCards = selectedCategory === 'All Zones' 
    ? zoneCards 
    : zoneCards.filter(c => c.category === selectedCategory)

  return (
    <section id="attractions" className="py-16 md:py-24 relative z-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Attraction Zones</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Explore Our <span className="text-gradient-heading">Entertainment Arenas</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl font-sans">
              Choose your zone below. Built with clean card layouts, crisp typography, and sleek hover interactions.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-rose-500 text-white font-bold shadow-sm shadow-rose-500/25'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Card Component Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCards.map((card) => {
            const Icon = card.icon

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 100, damping: 15 }}
                className={`bg-white p-7 rounded-3xl space-y-6 border border-slate-200/80 shadow-sm ${
                  card.isPrimary 
                    ? 'hover:border-rose-400 hover:shadow-xl hover:shadow-rose-500/5' 
                    : 'hover:border-sky-400 hover:shadow-xl hover:shadow-sky-500/5'
                } transition-all duration-300 relative group flex flex-col justify-between cursor-pointer`}
              >
                {/* Top Card Bar */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div 
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 cursor-pointer ${
                        card.isPrimary
                          ? 'bg-rose-50 border-rose-200 text-rose-500'
                          : 'bg-sky-50 border-sky-200 text-sky-600'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>

                    <span 
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border cursor-pointer ${
                        card.isPrimary
                          ? 'bg-rose-50 border-rose-200 text-rose-600'
                          : 'bg-sky-50 border-sky-200 text-sky-700'
                      }`}
                    >
                      {card.badgeText}
                    </span>
                  </div>

                  {/* Card Title & Category */}
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                      {card.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-rose-600 transition-colors">
                      {card.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed font-sans">
                    {card.description}
                  </p>
                </div>

                {/* Highlights List & CTA Button */}
                <div className="pt-4 border-t border-slate-100 space-y-5">
                  <ul className="space-y-2">
                    {card.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${card.isPrimary ? 'text-rose-500' : 'text-sky-600'}`} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Action Button */}
                  <a
                    href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to book tickets / discuss ${card.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between pt-1 group/btn"
                  >
                    <span className="text-xs font-bold text-slate-600 group-hover/btn:text-rose-600 transition-colors flex items-center gap-1">
                      <span>BOOK NOW</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </span>

                    <span 
                      className="p-2.5 rounded-xl bg-slate-100 group-hover/btn:bg-emerald-500 group-hover/btn:text-white text-slate-700 transition-colors"
                      aria-label={`Book ${card.title}`}
                    >
                      <Ticket className={`w-4 h-4 ${card.isPrimary ? 'text-rose-500 group-hover/btn:text-white' : 'text-sky-600 group-hover/btn:text-white'}`} />
                    </span>
                  </a>
                </div>

              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
