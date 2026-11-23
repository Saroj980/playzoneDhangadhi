import React from 'react'
import VisitUsSection from '../components/VisitUsSection.jsx'
import VenueOverviewShowcase from '../components/VenueOverviewShowcase.jsx'
import FaqSection from '../components/FaqSection.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

export default function VisitUsPage() {
  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      {/* 1. Full Visit Us Map, Hours & Location Component with Real Overview */}
      <VisitUsSection waveFill="text-[#E9F7FC] dark:text-[#0B0F19]" />

      {/* 2. Dedicated Campus Masterplan & Real Building Overview Showcase */}
      <VenueOverviewShowcase waveFill="text-[#F4FAFC] dark:text-[#0B0F19]" />

      {/* 3. FAQ Accordion for Visitors */}
      <FaqSection waveFill="text-[#EBF9FF] dark:text-[#0B0F19]" />

      {/* 4. Final CTA Banner */}
      <CtaBanner />
    </div>
  )
}
