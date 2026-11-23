import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapPin, Phone, Mail, Clock, Globe,
  Facebook, Instagram, Youtube,
  ArrowRight, Star, Heart
} from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const zoneLinks = [
  { label: 'Soft Play Kingdom (Ages 1–8)', href: '/soft-play' },
  { label: 'Arcade & VR Arena', href: '/arcade-vr' },
  { label: 'Family Restaurant & Cafe', href: '/restaurant' },
  { label: 'VIP Birthday Suites', href: '/parties' },
  { label: 'Packages & All-Day Passes', href: '/packages' },
]

const guideLinks = [
  { label: 'Operating Hours & Map', href: '/visit' },
  { label: 'Parent Guides & Health', href: '/parent-guides' },
  { label: 'Birthday Party Packages', href: '/parties' },
  { label: 'Safety & Hygiene Protocols', href: '/soft-play' },
  { label: 'Frequently Asked Questions', href: '/#faq' },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#0A2A66] text-white overflow-hidden">
      
      {/* Background Soft Ambient Light */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-sky-400/10 via-rose-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* ─── Main Content Grid ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* ═══ Column 1: Brand & Identity (4 cols) ═══ */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-4 group">
              <div className="relative shrink-0">
                <img
                  src="/logo/playzone_logo_white_glow.png"
                  alt="Playzone Dhangadhi"
                  className="h-20 sm:h-24 w-auto object-contain filter drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div>
                <span className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight block leading-tight">
                  PLAYZONE
                </span>
                <span className="text-xs sm:text-sm font-bold tracking-widest text-[#FF5364] uppercase block mt-0.5">
                  DHANGADHI · NEPAL
                </span>
              </div>
            </Link>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-300 block">
                WHERE FUN MEETS ADVENTURE!
              </span>
              <p className="text-slate-200 text-sm leading-relaxed font-sans max-w-sm">
                Dhangadhi’s premier climate-controlled family wonderland. Indoor Play • Parties • Events • Cafe.
              </p>
            </div>

            {/* High-Trust Rating Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm shadow-xs">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-white font-bold tracking-tight">
                5.0 · 10,000+ Happy Guests
              </span>
            </div>

            {/* Social Channels */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook', hover: 'hover:bg-blue-600' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram', hover: 'hover:bg-pink-600' },
                { icon: Youtube, href: '#', label: 'YouTube', hover: 'hover:bg-red-600' },
                { icon: Phone, href: 'tel:+9779761811558', label: 'Call Hotline', hover: 'hover:bg-emerald-600' },
              ].map(({ icon: Icon, href, label, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-slate-200 hover:text-white ${hover} hover:border-transparent transition-all duration-200 shadow-sm`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ═══ Column 2: Explore Zones (3 cols) ═══ */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF5364]" />
              <span>Explore Zones</span>
            </h4>

            <ul className="space-y-3">
              {zoneLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-all duration-150 inline-flex items-center gap-1.5 hover:translate-x-1 transform"
                  >
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ Column 3: Plan Your Visit (2.5 cols) ═══ */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Visitor Info</span>
            </h4>

            <ul className="space-y-3">
              {guideLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="text-slate-300 hover:text-white text-xs sm:text-sm font-medium transition-all duration-150 inline-flex items-center gap-1.5 hover:translate-x-1 transform"
                  >
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ═══ Column 4: Contact & Booking (2.5 cols) ═══ */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Visit & Contact</span>
            </h4>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF5364] shrink-0 mt-0.5" />
                <span className="leading-snug">Dhangadhi- 03, Kailali, Nepal</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mon – Sun: 10:00 AM – 10:00 PM</span>
              </li>

              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href="tel:+9779761811558" className="hover:text-white font-bold">
                  +977 9761811558
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href="mailto:info@playzonedhangadhi.com" className="hover:text-white">
                  info@playzonedhangadhi.com
                </a>
              </li>

              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-cyan-400 shrink-0" />
                <a 
                  href="https://www.playzonedhangadhi.com.np" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-white font-medium"
                >
                  www.playzonedhangadhi.com.np
                </a>
              </li>
            </ul>

            {/* Action Button */}
            <div className="pt-2">
              <a
                href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to book passes.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#FF5364] hover:bg-[#E84355] text-white font-display font-bold text-xs tracking-wider shadow-[0_4px_0_#C52839] hover:shadow-[0_2px_0_#C52839] hover:translate-y-0.5 active:translate-y-1 transition-all cursor-pointer"
              >
                <span>BOOK NOW</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ─── Bottom Clean Copyright Strip ─── */}
      <div className="border-t border-white/10 bg-[#061738] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300 font-sans">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            © 2026 Playzone Dhangadhi. All rights reserved. Made for family smiles.
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 text-slate-300">
            <Link to="/soft-play" className="hover:text-white transition-colors">Soft Play</Link>
            <Link to="/arcade-vr" className="hover:text-white transition-colors">Arcade & VR</Link>
            <Link to="/restaurant" className="hover:text-white transition-colors">Restaurant</Link>
            <Link to="/parties" className="hover:text-white transition-colors">Parties</Link>
            <Link to="/packages" className="hover:text-white transition-colors">Packages</Link>
            <Link to="/visit" className="hover:text-white transition-colors">Directions</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
