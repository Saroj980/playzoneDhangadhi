import React from 'react'

export default function WaveDivider({ 
  fillColor = "text-white dark:text-[#0B0F19]", 
  flip = false,
  className = "" 
}) {
  return (
    <div className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180 -mb-1' : '-mt-1'} ${className}`}>
      <svg 
        className={`relative block w-full h-8 sm:h-10 md:h-12 lg:h-14 ${fillColor}`}
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none"
      >
        <path 
          d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z" 
          fill="currentColor"
        />
      </svg>
    </div>
  )
}

