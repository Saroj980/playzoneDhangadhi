import React from 'react'
import { Link } from 'react-router-dom'
import { Phone, Users } from 'lucide-react'
import ExperiencePlanner from '../components/ExperiencePlanner.jsx'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

export default function PackagesPage() {
  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* 1. Full Chunky Pricing Planner Component */}
      <ExperiencePlanner />

      {/* 2. School & Group Excursions (Soft Cloud Aqua #E9F7FC) */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#E9F7FC] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-[40px] bg-white dark:bg-slate-800 p-8 sm:p-12 border-4 border-white dark:border-slate-700 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold uppercase tracking-wider border border-emerald-200">
                  <Users className="w-3.5 h-3.5" />
                  <span>COMMUNITY & SCHOOL PACKAGES</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] leading-snug">
                  Organizing a School Trip or Large Family Gathering?
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                  We host educational pre-school excursions, sports team celebrations, and family reunion groups (20+ to 150+ guests) with custom-tailored group packages, dedicated coordinators, and tailored meal boxes.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                  <a
                    href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book a School / Group package (20+ guests).')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d btn-3d-mint w-full sm:w-auto px-6 sm:px-7 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2"
                  >
                    <span>DISCUSS GROUP PACKAGE</span>
                  </a>
                  <a
                    href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d btn-3d-white w-full sm:w-auto px-6 sm:px-7 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200"
                  >
                    <span>BOOK NOW</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-center">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200">
                  <div className="font-display font-bold text-lg sm:text-xl text-[#109D7B]">Special Rates</div>
                  <div className="text-[11px] font-bold text-slate-500">Groups of 20+</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200">
                  <div className="font-display font-bold text-xl sm:text-2xl text-sky-500">Free</div>
                  <div className="text-[11px] font-bold text-slate-500">Teacher Entry</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200">
                  <div className="font-display font-bold text-xl sm:text-2xl text-purple-500">Private</div>
                  <div className="text-[11px] font-bold text-slate-500">Morning Slots</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-700/60 border border-slate-200">
                  <div className="font-display font-bold text-xl sm:text-2xl text-amber-500">Combo</div>
                  <div className="text-[11px] font-bold text-slate-500">Lunch Boxes</div>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Wave into Soft Sky CTA Section */}
        <WaveDivider fillColor="text-[#EBF9FF] dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* 3. Final CTA Banner */}
      <CtaBanner />

    </div>
  )
}
