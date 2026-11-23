import React from 'react'
import HeroSection from '../components/HeroSection.jsx'
import VideoShowcase from '../components/VideoShowcase.jsx'
import ValuePropsSection from '../components/ValuePropsSection.jsx'
import InsidePlayzoneSection from '../components/InsidePlayzoneSection.jsx'
import ExperiencePlanner from '../components/ExperiencePlanner.jsx'
import TestimonialsSection from '../components/TestimonialsSection.jsx'
import AwardsSection from '../components/AwardsSection.jsx'
import LatestNewsSection from '../components/LatestNewsSection.jsx'
import FaqSection from '../components/FaqSection.jsx'
import CtaBanner from '../components/CtaBanner.jsx'

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (Pure White #FFFFFF with Fredoka typography, tactile CTAs, interactive mascot showcase & trust counter strip) */}
      <HeroSection />

      {/* 2. Video / Virtual Tour Showcase (Pastel Lemon #FFF9D7 with 16:9 lightbox player) */}
      <VideoShowcase />

      {/* 3. Value Proposition Section (Soft Sky #EBF9FF with exact 5 pillar cards matching Khan Kids) */}
      <ValuePropsSection />

      {/* 4. Inside Playzone Section (Pastel Lemon #FFF9D7 with 4 category switcher tabs & live photo cutouts) */}
      <InsidePlayzoneSection />

      {/* 5. Packages & Passes (Pure White #FFFFFF with 4 tactile pricing cards & guarantees) */}
      <ExperiencePlanner />

      {/* 6. Testimonials Carousel (Soft Cloud Aqua #E9F7FC with parent review slider & star ratings) */}
      <TestimonialsSection />

      {/* 7. Awards & Credibility Badges (Pure White #FFFFFF with 4 trust & safety badges) */}
      <AwardsSection />

      {/* 8. Latest News & Parent Guides (Pure White #FFFFFF with 3 article cards & #109D7B mint green buttons) */}
      <LatestNewsSection />

      {/* 9. FAQ Accordion (Soft Cloud #F4FAFC with smooth wave into Soft Sky #EBF9FF CTA Banner) */}
      <FaqSection waveFill="text-[#EBF9FF] dark:text-[#0B0F19]" />

      {/* 10. Final Call to Action Banner (Soft Sky #EBF9FF with "Let's Start Playing!" & fast booking) */}
      <CtaBanner />
    </>
  )
}
