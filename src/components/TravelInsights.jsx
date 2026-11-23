import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ArrowUpRight, Calendar, User } from 'lucide-react'

const insights = [
  {
    id: 1,
    title: 'The Essential Guide To Exploring Souq Waqif Heritage',
    category: 'Cultural Guide',
    date: 'August 2026',
    author: 'Travel Advisory Desk',
    excerpt: 'Navigating ancient spice markets, falconry quarters, traditional tea shops, and evening musical performances.',
    image: '/logo/playzone.jpeg',
  },
  {
    id: 2,
    title: 'Desert Dunes & Inland Sea: What To Pack & Expect',
    category: 'Adventure Tips',
    date: 'July 2026',
    author: 'Safari Operations',
    excerpt: 'Everything you need to know about sand dune safaris, sunset photography, traditional Bedouin etiquette, and clothing recommendations.',
    image: '/logo/playzone.jpeg',
  },
  {
    id: 3,
    title: 'Modern Marvels: Architectural Highlights Along Doha Corniche',
    category: 'Architecture & Art',
    date: 'July 2026',
    author: 'Curated Excursions',
    excerpt: 'An architectural breakdown of the Museum of Islamic Art, National Museum of Qatar, and modern skyline landmarks.',
    image: '/logo/playzone.jpeg',
  },
]

export default function TravelInsights() {
  return (
    <section className="py-20 md:py-28 bg-slate-100/60 border-y border-slate-200/80 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFF2EE] border border-[#F1592A]/20 text-[#F1592A] text-xs font-bold uppercase tracking-wider shadow-soft-sm">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Editorial Journal</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900">
              Latest Insights & <span className="text-gradient-primary">Travel Tips</span>
            </h2>
            <p className="text-slate-600 text-sm md:text-base max-w-xl font-sans">
              Expert guides, cultural orientation, and destination advice curated by our travel specialists.
            </p>
          </div>
        </div>

        {/* 3 Editorial Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((article) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 100, damping: 15 }}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-soft-md hover:shadow-soft-lg overflow-hidden group cursor-pointer flex flex-col justify-between"
            >
              {/* Article Banner Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-200">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#F1592A] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Body Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-[11px] text-slate-500 font-medium">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#F1592A]" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-[#F07CA1]" />
                      <span>{article.author}</span>
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#F1592A] transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed font-sans line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 group-hover:text-[#F1592A] transition-colors flex items-center gap-1">
                    <span>Read Full Article</span>
                  </span>
                  <div className="w-8 h-8 rounded-xl bg-slate-100 group-hover:bg-[#F1592A] group-hover:text-white text-slate-600 flex items-center justify-center transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
