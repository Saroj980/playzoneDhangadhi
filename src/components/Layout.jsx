import React from 'react'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import FloatingWhatsApp from './FloatingWhatsApp.jsx'

export default function Layout({ children }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#231F20] dark:bg-[#0B0F19] dark:text-white relative flex flex-col font-sans selection:bg-[#FF5364]/20 selection:text-[#FF5364]">
      {/* Sticky Header with pure white background */}
      <Header />

      {/* Main Content Body */}
      <div className="flex-1">
        {children}
      </div>

      {/* Floating Direct Contact WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Khan Kids Style Deep Navy Footer */}
      <Footer />
    </div>
  )
}
