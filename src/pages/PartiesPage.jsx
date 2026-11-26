import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  PartyPopper, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Calendar, 
  Clock, 
  Users, 
  Cake,
  Music,
  Gift,
  Crown,
  Smile,
  Utensils,
  Ticket,
  MessageCircle
} from 'lucide-react'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const partyIncludes = [
  {
    title: 'Private Air-Conditioned Suite',
    desc: '2.5 Hours private hall access dedicated solely to your family and invited guests with comfortable seating and music system.',
    icon: Crown,
    iconBg: 'bg-purple-100 dark:bg-purple-900/60 text-purple-600'
  },
  {
    title: 'Custom Balloon Arch & Backdrop',
    desc: 'Personalized thematic balloon backdrop with your child’s name, age, and favorite colors for stunning family photos.',
    icon: PartyPopper,
    iconBg: 'bg-rose-100 dark:bg-rose-900/60 text-[#FF5364]'
  },
  {
    title: 'Dedicated Party Coordinator',
    desc: 'A high-energy team member who leads engaging games, coordinates cake cutting, and ensures everything runs smoothly.',
    icon: Smile,
    iconBg: 'bg-amber-100 dark:bg-amber-900/60 text-amber-600'
  },
  {
    title: 'Fresh Kids Meal Platters',
    desc: 'Freshly baked pizzas, crispy burgers, fries, juice boxes, and snacks served hot right when guests get hungry.',
    icon: Utensils,
    iconBg: 'bg-orange-100 dark:bg-orange-900/60 text-orange-600'
  },
  {
    title: 'Free Arcade Play Tokens',
    desc: 'Every attending child receives complimentary arcade tokens to play claw machines, racing, and video games!',
    icon: Ticket,
    iconBg: 'bg-sky-100 dark:bg-sky-900/60 text-sky-600'
  },
  {
    title: 'Zero-Stress Clean-Up',
    desc: 'We take care of all the set-up and post-party clean up so parents simply arrive, celebrate, and head home relaxed.',
    icon: Sparkles,
    iconBg: 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600'
  }
]

const partyTiers = [
  {
    name: 'Classic Birthday Bash',
    guests: 'Up to 10 Kids',
    rateLabel: 'Custom Package',
    rateNote: 'Inquire for Details',
    popular: false,
    color: 'border-sky-300',
    btnClass: 'btn-3d-secondary',
    perks: [
      '2 Hours Private Party Suite Access',
      'Standard Colorful Balloon Setup',
      'Kids Meal Platter (Burger + Fries + Drink)',
      'Arcade Tokens for guests',
      'Dedicated Party Host'
    ]
  },
  {
    name: 'VIP Super Star Fiesta',
    guests: 'Up to 15 Guests',
    rateLabel: 'Tailored VIP Package',
    rateNote: 'Discuss with Our Host',
    popular: true,
    color: 'border-purple-300',
    btnClass: 'btn-3d-purple',
    perks: [
      '2.5 Hours Private Party Suite Access',
      'Custom Themed Balloon Arch with Name',
      'Multi-Cuisine Kids & Adult Platters',
      'Arcade Tokens for all guests',
      'Dedicated Games Host & DJ Music',
      'Special Birthday Child Gift Hamper'
    ]
  },
  {
    name: 'Mega Royal Celebration',
    guests: 'Up to 30 Guests',
    rateLabel: 'Grand Hall Package',
    rateNote: 'Custom Consultation',
    popular: false,
    color: 'border-amber-300',
    btnClass: 'btn-3d-gold',
    perks: [
      '3 Hours Full VIP Event Hall Reservation',
      'Grand Deluxe Balloon & Light Stage',
      'Full Multi-Cuisine Feast for all guests',
      'Arcade Tokens + VR Simulator Passes',
      'Professional Sound, Host & Mascot Entry',
      'Unlimited Soft Play Access for all kids'
    ]
  }
]

export default function PartiesPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', guests: '15', package: 'VIP Fiesta' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const msg = `Hello Playzone Dhangadhi! I want to book a Birthday Party:\n- Parent Name: ${formData.name}\n- Phone: ${formData.phone}\n- Date: ${formData.date}\n- Expected Guests: ${formData.guests}\n- Selected Package: ${formData.package}`
    window.open(getWhatsAppUrl(msg), '_blank')
  }

  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* ═══ 1. Hero Section (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-14 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-200 dark:border-purple-900/60 text-purple-700 dark:text-purple-300 text-xs font-bold uppercase tracking-wider shadow-sm">
                <PartyPopper className="w-4 h-4 text-purple-500" />
                <span>OVER 1,200+ UNFORGETTABLE BIRTHDAYS HOSTED</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] tracking-tight leading-[1.15]">
                VIP Birthday <span className="text-[#8B5CF6]">Celebrations!</span>
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Celebrate unforgettable kids’ birthdays, teen get-togethers, and adult milestone parties! Enjoy our modern decorated party hall with balloon arches, neon backdrops, fresh Cafe meals, and trampoline/VR play passes.
              </p>

              {/* 3D Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <a
                  href="#booking-form"
                  className="btn-3d btn-3d-purple w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>CHECK DATE & BOOK NOW</span>
                </a>

                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book a VIP birthday party suite.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-white w-full sm:w-auto px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200"
                >
                  <Phone className="w-4 h-4 text-[#FF5364]" />
                  <span>DISCUSS NOW</span>
                </a>
              </div>

              {/* Trust Checkmarks */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs font-bold text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Private Soundproof Suites</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Custom Balloon Theme Decor</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Dedicated Host Handles Everything</span>
                </div>
              </div>
            </div>

            {/* Right Mascot & Photo Graphic */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[36px] bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-2xl border-4 border-slate-100 dark:border-slate-700">
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                  <img
                    src="/images/birthday_party.jpg"
                    alt="Birthday Party Suite"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  
                  {/* Mascot PNG Cutout */}
                  <div className="absolute bottom-2 right-4 h-40 sm:h-48 w-auto pointer-events-none filter drop-shadow-xl">
                    <img
                      src="/images/png/party_hero.png"
                      alt="Sparky the Host"
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                        <PartyPopper className="w-3.5 h-3.5" />
                      </div>
                      <span>Sparky the Host (VIP Celebrations)</span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-white max-w-[200px]">
                    <p className="text-xs font-bold leading-tight drop-shadow-md">
                      "Unforgettable birthdays, custom decor, games and giant smiles!"
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Wave into Pastel Lemon Section */}
        <WaveDivider fillColor="text-[#FFF9D7] dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 2. All-Inclusive Features (Pastel Lemon #FFF9D7) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 dark:bg-amber-950/40 border border-amber-300 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
              <PartyPopper className="w-4 h-4 text-amber-800" />
              <span>100% STRESS-FREE FOR PARENTS</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
              What Every Birthday <span className="text-[#8B5CF6]">Package Includes</span>
            </h2>

            <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed">
              From greeting your guests to the cake cutting ceremony and farewell gifts, we handle every detail so you can simply enjoy the day.
            </p>
          </div>

          <div className="mt-12 sm:mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partyIncludes.map((inc, i) => (
              <div
                key={i}
                className="p-6 sm:p-7 rounded-[28px] bg-white dark:bg-slate-800 border-2 border-purple-200/80 dark:border-slate-700 shadow-md flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-xs border border-purple-200/50 ${inc.iconBg}`}>
                  <inc.icon className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-base text-[#0A2A66]">
                    {inc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                    {inc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Wave into Pure White Packages Section */}
        <WaveDivider fillColor="text-white dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 3. Party Packages & Inquiry Form (Pure White #FFFFFF) ═══ */}
      <section id="booking-form" className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
              Choose Your Party <span className="text-[#8B5CF6]">Package</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans">
              All packages include air-conditioned private suite, host, food, and arcade credits.
            </p>
          </div>

          {/* 3 Pricing Cards */}
          <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {partyTiers.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-[32px] bg-white dark:bg-slate-800 p-7 sm:p-8 border-4 ${tier.color} dark:border-slate-700 shadow-xl flex flex-col justify-between space-y-6 ${
                  tier.popular ? 'ring-4 ring-purple-400/30' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase text-purple-600 dark:text-purple-400">
                      {tier.guests}
                    </span>
                    {tier.popular && (
                      <span className="px-3 py-1 rounded-full bg-[#8B5CF6] text-white text-[10px] font-bold uppercase">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#0A2A66]">
                    {tier.name}
                  </h3>

                  <div className="space-y-0.5">
                    <div className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] dark:text-white">
                      {tier.rateLabel}
                    </div>
                    <div className="text-xs font-bold text-[#8B5CF6]">
                      {tier.rateNote}
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-700">
                    {tier.perks.map((p, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to discuss and book the ${tier.name} package.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-3d ${tier.btnClass} w-full py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2`}
                  >
                    <span>DISCUSS {tier.name.split(' ')[0].toUpperCase()}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Date Inquiry Form */}
          <div className="mt-14 max-w-3xl mx-auto rounded-[36px] bg-white dark:bg-slate-800 p-8 sm:p-10 border-4 border-white dark:border-slate-700 shadow-xl">
            <h3 className="font-display font-bold text-lg text-[#0A2A66] text-center">
              Check Date Availability & Discuss Custom Package Details
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 text-center mt-1">
              Our party manager will call you within 15 minutes to confirm room availability and custom themes.
            </p>

            {submitted ? (
              <div className="mt-6 p-6 rounded-2xl bg-emerald-50 text-emerald-900 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-display font-bold text-base">Thank You! Inquiry Received</h4>
                <p className="text-xs">We have reserved your tentative spot. Our host will call you shortly at {formData.phone}!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Parent Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Saroj Joshi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9761811558"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Celebration Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">Estimated Guests</label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-400"
                  >
                    <option value="10">Up to 10 Kids</option>
                    <option value="15">15 - 20 Guests</option>
                    <option value="30">30+ Mega Party</option>
                  </select>
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="btn-3d btn-3d-purple w-full py-4 text-xs font-bold tracking-wide flex items-center justify-center gap-2"
                  >
                    <PartyPopper className="w-4 h-4" />
                    <span>SUBMIT PARTY INQUIRY</span>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Wave into Soft Sky CTA Section */}
        <WaveDivider fillColor="text-[#EBF9FF] dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 4. Final CTA Banner ═══ */}
      <CtaBanner />

    </div>
  )
}

