import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Newspaper, ArrowRight, Calendar, Sparkles } from 'lucide-react'
import { blogArticles } from '../data/blogArticles.js'
import WaveDivider from './WaveDivider.jsx'

export default function LatestNewsSection() {
  return (
    <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#D1FAE5] text-[#065F46] border-2 border-[#10B981]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#10B981] rotate-[-1deg]"
          >
            <Newspaper className="w-4 h-4 text-[#059669]" />
            <span>INSIDER GUIDES • TIPS FOR PARENTS & KIDS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            The Latest from <span className="text-[#FF5364]">Playzone Dhangadhi</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
            Helpful tips for family outings, developmental benefits of active play, and insider guides to making the most of every visit in Kailali.
          </p>
        </div>

        {/* 3 Articles Grid (Khan Kids 3-Card Layout with Duolingo Tactile 3D Bottoms) */}
        <div className="mt-12 sm:mt-14 grid md:grid-cols-3 gap-6 sm:gap-7">
          {blogArticles.map((art) => (
            <motion.div
              key={art.id}
              whileHover={{ y: -8, scale: 1.015 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
              className="rounded-[28px] bg-white dark:bg-slate-800 border-2 border-slate-200/80 border-b-[5px] border-b-[#109D7B] shadow-[0_8px_25px_rgba(10,42,102,0.06)] hover:shadow-[0_16px_36px_rgba(10,42,102,0.12)] overflow-hidden flex flex-col justify-between group transition-all"
            >
              <div>
                {/* Article Image Container */}
                <Link to={`/parent-guides/${art.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-slate-900 cursor-pointer">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                  />
                  <div className="absolute top-3.5 left-3.5">
                    <span className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm ${art.tagColor}`}>
                      {art.tag}
                    </span>
                  </div>
                </Link>

                {/* Article Body */}
                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span>{art.date}</span>
                    <span>{art.readTime}</span>
                  </div>

                  <Link to={`/parent-guides/${art.slug}`} className="block">
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#0A2A66] dark:text-white leading-snug group-hover:text-[#FF5364] transition-colors line-clamp-2">
                      {art.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed line-clamp-3">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              {/* Khan Kids Signature Mint Green (#109D7B) "Learn More" Button */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
                <Link
                  to={`/parent-guides/${art.slug}`}
                  className="w-full py-2.5 rounded-xl bg-[#109D7B] hover:bg-[#0E8569] text-white font-display font-bold text-xs tracking-wide shadow-[0_3px_0_#0A6E56] hover:shadow-[0_1px_0_#0A6E56] hover:translate-y-0.5 active:translate-y-1 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Wave Transition into FAQ Section (Soft Cloud #F4FAFC) */}
      <WaveDivider 
        fillColor="text-[#F4FAFC] dark:text-[#0B0F19]" 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
