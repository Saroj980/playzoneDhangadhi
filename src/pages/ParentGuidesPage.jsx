import React from 'react'
import { Activity, Users, ShieldCheck, Heart } from 'lucide-react'
import LatestNewsSection from '../components/LatestNewsSection.jsx'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

export default function ParentGuidesPage() {
  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* 1. Core News & Articles Component */}
      <LatestNewsSection />

      {/* 2. Screen Time & Active Play Tips (Soft Cloud #F4FAFC) */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#F4FAFC] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-[40px] bg-white dark:bg-slate-800 p-8 sm:p-12 border-4 border-white dark:border-slate-700 shadow-xl">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] text-center">
              Our 4 Golden Principles for Healthy Childhood Play
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 text-center max-w-xl mx-auto mt-2">
              Developed in consultation with pediatric health specialists in Kailali.
            </p>

            <div className="mt-10 sm:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-sky-50 dark:bg-slate-700/60 border border-sky-200/80 space-y-3">
                <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-600 flex items-center justify-center shadow-xs border border-sky-200/60">
                  <Activity className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <h4 className="font-display font-bold text-base text-[#0A2A66]">Active Movement</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  At least 60 minutes of active running, climbing, and tumbling to strengthen heart, bones, and balance.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-rose-50 dark:bg-slate-700/60 border border-rose-200/80 space-y-3">
                <div className="w-12 h-12 rounded-full bg-rose-100 text-[#FF5364] flex items-center justify-center shadow-xs border border-rose-200/60">
                  <Users className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <h4 className="font-display font-bold text-base text-[#0A2A66]">Social Collaboration</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  Sharing balls, taking turns on slides, and cheering friends in arcade games builds empathy and communication.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-amber-50 dark:bg-slate-700/60 border border-amber-200/80 space-y-3">
                <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-xs border border-amber-200/60">
                  <ShieldCheck className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <h4 className="font-display font-bold text-base text-[#0A2A66]">Hospital-Grade Clean</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  Peace of mind starts with daily anti-bacterial fogging and clean socks policies so play stays safe.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-purple-50 dark:bg-slate-700/60 border border-purple-200/80 space-y-3">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center shadow-xs border border-purple-200/60">
                  <Heart className="w-6 h-6" strokeWidth={2.3} />
                </div>
                <h4 className="font-display font-bold text-base text-[#0A2A66]">Family Connection</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                  Shared laughter over stone-baked pizza and air hockey turns simple afternoons into lifelong family memories.
                </p>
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
