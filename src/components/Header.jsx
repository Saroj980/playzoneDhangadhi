import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home,
  Phone, 
  ChevronDown, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  ArrowRight,
  Baby,
  Gamepad2,
  Utensils,
  PartyPopper,
  Ticket,
  BookOpen,
  MapPin,
  Sparkles,
  Zap,
  MessageCircle
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [mobileDropdown, setMobileDropdown] = useState(null)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const dropdownRef = useRef(null)

  // Track window scroll for subtle elevation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menus on page navigation
  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }, [location.pathname])

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" ref={dropdownRef}>
      
      {/* ═══ Khan Academy Kids Pure White Sticky Navbar ═══ */}
      <div className={`transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-[0_4px_20px_rgba(10,42,102,0.06)] border-b border-slate-100 dark:border-slate-800'
          : 'bg-white dark:bg-slate-900 border-b border-slate-100/90 dark:border-slate-800'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* ─── Left: Brand Logo (Links to Home /) ─── */}
            <Link to="/" className="flex items-center gap-3 sm:gap-3.5 shrink-0 group py-1">
              <div className="h-14 sm:h-16 w-auto flex items-center shrink-0">
                <img
                  src="/logo/playzone_logo_header.png"
                  alt="Playzone Dhangadhi"
                  className="h-full w-auto object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display font-bold text-base sm:text-xl tracking-tight text-[#0A2A66] dark:text-white leading-tight block">
                  PLAYZONE
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-[#FF5364] tracking-widest uppercase block">
                  DHANGADHI
                </span>
              </div>
            </Link>

            {/* ─── Center: Khan Kids Multi-Page Navigation with Dropdowns ─── */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              
              {/* Home */}
              <NavLink
                to="/"
                end
                className={({ isActive }) => `px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-50 text-[#FF5364] shadow-xs'
                    : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Home
              </NavLink>

              {/* Zones & Play Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('zones')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'zones' ? null : 'zones')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    location.pathname.startsWith('/soft-play') || location.pathname.startsWith('/arcade-vr')
                      ? 'bg-rose-50 text-[#FF5364]'
                      : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>Zones & Play</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'zones' ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'zones' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 w-72 mt-2 bg-white dark:bg-slate-800 rounded-3xl p-3 shadow-2xl border-2 border-slate-100 dark:border-slate-700 space-y-1.5 z-50"
                    >
                      <Link
                        to="/soft-play"
                        className="flex items-start gap-3 p-3 rounded-2xl hover:bg-sky-50 dark:hover:bg-slate-700/60 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Baby className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs text-[#0A2A66] dark:text-white group-hover:text-sky-600">
                            Junior Soft Play
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans leading-tight mt-0.5">
                            Ages 1–8 • Padded ball pits, foam slides & tunnels
                          </p>
                        </div>
                      </Link>

                      <Link
                        to="/arcade-vr"
                        className="flex items-start gap-3 p-3 rounded-2xl hover:bg-rose-50 dark:hover:bg-slate-700/60 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/50 text-[#FF5364] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Gamepad2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs text-[#0A2A66] dark:text-white group-hover:text-[#FF5364]">
                            Arcade & VR Arena
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans leading-tight mt-0.5">
                            50+ Consoles, motion simulators & tickets
                          </p>
                        </div>
                      </Link>

                      <Link
                        to="/#inside-playzone"
                        className="flex items-start gap-3 p-3 rounded-2xl hover:bg-emerald-50 dark:hover:bg-slate-700/60 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-[#109D7B] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Zap className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs text-[#0A2A66] dark:text-white group-hover:text-[#109D7B]">
                            Trampoline & Action
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans leading-tight mt-0.5">
                            Donut slide, rodeo bull & velcro wall
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dining & Parties Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveDropdown('dining')}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  onClick={() => setActiveDropdown(activeDropdown === 'dining' ? null : 'dining')}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                    location.pathname.startsWith('/restaurant') || location.pathname.startsWith('/parties')
                      ? 'bg-rose-50 text-[#FF5364]'
                      : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <span>Dining & Parties</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'dining' ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {activeDropdown === 'dining' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-0 w-72 mt-2 bg-white dark:bg-slate-800 rounded-3xl p-3 shadow-2xl border-2 border-slate-100 dark:border-slate-700 space-y-1.5 z-50"
                    >
                      <Link
                        to="/restaurant"
                        className="flex items-start gap-3 p-3 rounded-2xl hover:bg-amber-50 dark:hover:bg-slate-700/60 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <Utensils className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs text-[#0A2A66] dark:text-white group-hover:text-amber-600">
                            Family Restaurant & Cafe
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans leading-tight mt-0.5">
                            Stone-baked pizzas, burgers, momos & shakes
                          </p>
                        </div>
                      </Link>

                      <Link
                        to="/parties"
                        className="flex items-start gap-3 p-3 rounded-2xl hover:bg-purple-50 dark:hover:bg-slate-700/60 transition-colors group"
                      >
                        <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <PartyPopper className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="font-display font-bold text-xs text-[#0A2A66] dark:text-white group-hover:text-purple-600">
                            VIP Birthday Suites
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans leading-tight mt-0.5">
                            Private party suites, decor, cake & dedicated host
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Packages & Passes */}
              <NavLink
                to="/packages"
                className={({ isActive }) => `px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-50 text-[#FF5364]'
                    : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Packages & Passes
              </NavLink>

              {/* Parent Guides & News */}
              <NavLink
                to="/parent-guides"
                className={({ isActive }) => `px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-50 text-[#FF5364]'
                    : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Parent Guides
              </NavLink>

              {/* Visit Us */}
              <NavLink
                to="/visit"
                className={({ isActive }) => `px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-50 text-[#FF5364]'
                    : 'text-[#231F20] dark:text-slate-200 hover:text-[#FF5364] hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                Visit & Directions
              </NavLink>

            </nav>

            {/* ─── Right: Hotline + Theme Toggle + WhatsApp Booking Action Button ─── */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to chat or book passes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden xl:flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                <span>+977 9761811558</span>
              </a>

              {/* Signature Booking Action Button (Links to WhatsApp) */}
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes or inquire about party packages.')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-display font-bold text-xs tracking-wider shadow-[0_4px_0_#065f46] hover:shadow-[0_2px_0_#065f46] hover:translate-y-0.5 active:translate-y-1 transition-all flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>BOOK NOW</span>
              </a>
            </div>

            {/* ─── Mobile View: Hamburger Button ─── */}
            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* ═══ Mobile Multi-Page Drawer ═══ */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-6 space-y-4 shadow-xl overflow-hidden max-h-[85vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-2">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center gap-2.5"
                >
                  <Home className="w-4 h-4 text-sky-500" />
                  <span>Home</span>
                </Link>

                {/* Mobile Zones Accordion */}
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-2 space-y-1">
                  <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Zones & Attractions
                  </div>
                  <Link
                    to="/soft-play"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <Baby className="w-4 h-4 text-sky-500" />
                    <span>Junior Soft Play (Ages 1–8)</span>
                  </Link>
                  <Link
                    to="/arcade-vr"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <Gamepad2 className="w-4 h-4 text-[#FF5364]" />
                    <span>Arcade & VR Arena</span>
                  </Link>
                  <Link
                    to="/#inside-playzone"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <Zap className="w-4 h-4 text-[#109D7B]" />
                    <span>Trampoline & Action Arena</span>
                  </Link>
                </div>

                {/* Mobile Dining & Parties */}
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-2 space-y-1">
                  <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Dining & Celebrations
                  </div>
                  <Link
                    to="/restaurant"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <Utensils className="w-4 h-4 text-amber-500" />
                    <span>Family Restaurant & Cafe</span>
                  </Link>
                  <Link
                    to="/parties"
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 hover:bg-white dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
                  >
                    <PartyPopper className="w-4 h-4 text-purple-500" />
                    <span>VIP Birthday Suites</span>
                  </Link>
                </div>

                <Link
                  to="/packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center gap-2.5"
                >
                  <Ticket className="w-4 h-4 text-emerald-500" />
                  <span>Packages & Passes</span>
                </Link>

                <Link
                  to="/parent-guides"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center gap-2.5"
                >
                  <BookOpen className="w-4 h-4 text-sky-500" />
                  <span>Parent Guides & News</span>
                </Link>

                <Link
                  to="/visit"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-2xl text-xs font-bold bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center gap-2.5"
                >
                  <MapPin className="w-4 h-4 text-rose-500" />
                  <span>Visit Us & Map</span>
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes or plan a visit.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 rounded-2xl bg-emerald-600 text-white text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>BOOK NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I have a quick question.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-white w-full py-3 text-xs font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>DISCUSS NOW (+977 9761811558)</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </header>
  )
}
