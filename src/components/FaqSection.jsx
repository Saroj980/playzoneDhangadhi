import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  HelpCircle, 
  ChevronDown, 
  Phone, 
  MessageCircle, 
  Sparkles,
  Clock,
  Ticket,
  ShieldCheck,
  PartyPopper,
  Car,
  Utensils
} from 'lucide-react'
import WaveDivider from './WaveDivider.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const faqs = [
  {
    q: 'Is Playzone Dhangadhi only for little kids, or can teenagers and adults enjoy too?',
    a: 'Playzone Dhangadhi is built for ALL age groups! While our padded Soft Play zone is dedicated strictly to little kids (Ages 1–8), our Trampoline Park, Mechanical Rodeo Bull, VR Simulators, Arcade Arena, Modern Cafe, and Outdoor Garden are designed for teenagers, young adults, and families.',
    icon: Sparkles,
    iconBg: 'bg-rose-100 dark:bg-rose-900/50 text-[#FF5364]',
    category: 'All Ages'
  },
  {
    q: 'What are the daily opening hours of Playzone Dhangadhi?',
    a: 'We are open 7 days a week! Monday through Friday from 10:00 AM to 9:00 PM. On Saturdays, Sundays, and public holidays, we operate extended celebration hours from 9:00 AM to 10:30 PM.',
    icon: Clock,
    iconBg: 'bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300',
    category: 'Hours & Access'
  },
  {
    q: 'How does entry and ticket pricing work?',
    a: 'Entry for parents and visitors into the facility, restaurant, and arcade area is FREE! You only pay for the specific activities your children enjoy, with transparent packages tailored for every family or group upon consultation at the counter.',
    icon: Ticket,
    iconBg: 'bg-rose-100 dark:bg-rose-900/50 text-[#FF5364]',
    category: 'Tickets & Packages'
  },
  {
    q: 'Are clean grip-socks required in the soft play area?',
    a: 'Yes! To maintain 100% medical-grade hygiene and prevent slips, clean anti-slip grip socks are mandatory for all children and accompanying adults entering the soft play zone. You may bring your own or purchase sanitized Playzone grip socks at the front desk for a nominal fee.',
    icon: ShieldCheck,
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300',
    category: 'Hygiene & Safety'
  },
  {
    q: 'How can we book a private birthday party or group event?',
    a: 'You can reserve a birthday suite or event hall by calling our team at +977 9761811558 or dropping by in person. Our all-inclusive party packages include 2.5 hours private hall access, custom balloon theme decor, dedicated games coordinator, food platters, and arcade passes!',
    icon: PartyPopper,
    iconBg: 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300',
    category: 'Parties'
  },
  {
    q: 'Is there parking and WiFi available at the venue?',
    a: 'Yes, we have dedicated, secure free parking space at Dhangadhi- 03 for two-wheelers and cars with security guards on duty. Free high-speed WiFi is available throughout the park.',
    icon: Car,
    iconBg: 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300',
    category: 'Amenities'
  },
  {
    q: 'Is outside food allowed inside Playzone?',
    a: 'Outside food and drinks are not permitted, with the sole exception of custom birthday cakes when booking a private birthday suite. Our in-house family restaurant offers a hygienic, delicious multi-cuisine menu with pizzas, burgers, momos, mocktails, and fresh kid combos.',
    icon: Utensils,
    iconBg: 'bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300',
    category: 'Dining'
  }
]

export default function FaqSection({ waveFill = "text-white dark:text-[#0B0F19]" }) {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#F4FAFC] dark:bg-[#0B0F19] text-slate-900 dark:text-white transition-colors duration-300">
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header (Khan Kids Exact Expressive Style) */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-[#FEF3C7] text-[#92400E] border-2 border-[#F59E0B]/30 font-display font-black text-xs sm:text-sm shadow-[0_3px_0_#F59E0B] rotate-[1deg]"
          >
            <HelpCircle className="w-4 h-4 text-[#D97706]" />
            <span>CLEAR & HONEST • FREQUENTLY ASKED QUESTIONS</span>
          </motion.div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] dark:text-white leading-tight tracking-tight">
            Got Questions? <span className="text-[#FFB800]">We’ve Got Answers!</span>
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
            Planning your first visit or birthday party? Here are the most common questions answered.
          </p>
        </div>

        {/* Accordion List with Duolingo Tactile 3D Physics */}
        <div className="mt-12 sm:mt-14 space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-[28px] border-2 border-b-[5px] transition-all overflow-hidden ${
                  isOpen
                    ? 'border-[#FF5364] border-b-[#b82e3d] bg-white dark:bg-slate-800 shadow-xl'
                    : 'border-slate-200 border-b-slate-300 dark:border-slate-700 dark:border-b-slate-800 bg-white/80 dark:bg-slate-800/60 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 shadow-xs border border-slate-200/40 ${faq.iconBg}`}>
                      <faq.icon className="w-5 h-5" strokeWidth={2.3} />
                    </div>
                    <span className="font-display font-bold text-sm sm:text-base text-[#0A2A66] leading-snug">
                      {faq.q}
                    </span>
                  </div>

                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isOpen 
                      ? 'bg-[#FF5364] text-white rotate-180' 
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-500'
                  }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-5 pb-6 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed border-t border-slate-100 dark:border-slate-700/60 pt-4"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Quick Help Pill Strip */}
        <div className="mt-12 sm:mt-14 text-center">
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Still have a question? Our friendly team is always here to help!
          </p>
          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={getWhatsAppUrl('Hi Playzone Dhangadhi, I have a question about visiting and passes.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d btn-3d-mint w-full sm:w-auto px-6 py-3 text-xs font-bold tracking-wide flex items-center justify-center gap-2 text-white"
            >
              <span>DISCUSS NOW</span>
            </a>
            <a
              href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book a pass.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d btn-3d-primary w-full sm:w-auto px-6 py-3 text-xs font-bold tracking-wide flex items-center justify-center gap-2"
            >
              <span>BOOK NOW</span>
            </a>
          </div>
        </div>

      </div>

      {/* Wave Transition into Next Section */}
      <WaveDivider 
        fillColor={waveFill} 
        className="mt-10 sm:mt-12 -mb-1 block"
      />

    </section>
  )
}
