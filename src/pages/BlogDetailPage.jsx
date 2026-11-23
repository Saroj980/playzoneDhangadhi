import React, { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  ChevronRight, 
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Tag
} from 'lucide-react'
import { blogArticles } from '../data/blogArticles.js'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

export default function BlogDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  const article = blogArticles.find(a => a.slug === slug)

  // Fallback if not found
  if (!article) {
    return (
      <div className="pt-32 pb-24 text-center px-4 max-w-xl mx-auto">
        <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 text-[#FF5364] flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="font-display font-black text-2xl text-[#0A2A66]">
          Article Not Found
        </h1>
        <p className="text-slate-600 text-sm mt-2 mb-6">
          The guide you are looking for may have moved or been updated.
        </p>
        <Link
          to="/parent-guides"
          className="btn-3d btn-3d-mint px-6 py-3 text-xs font-bold inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO ALL GUIDES</span>
        </Link>
      </div>
    )
  }

  const relatedArticles = blogArticles.filter(a => a.id !== article.id)

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: window.location.href,
      }).catch(() => {})
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Article link copied to clipboard!')
    }
  }

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `Check out this helpful guide from Playzone Dhangadhi: "${article.title}" - ${window.location.href}`
  )}`

  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* ═══ 1. Breadcrumbs & Header ═══ */}
      <section className="relative pt-8 sm:pt-12 pb-8 bg-[#F4FAFC] dark:bg-[#0E1526] border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
            <Link to="/" className="hover:text-[#FF5364] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/parent-guides" className="hover:text-[#FF5364] transition-colors">Parent Guides & Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#0A2A66] dark:text-white font-bold truncate max-w-[200px] sm:max-w-xs">
              {article.title}
            </span>
          </nav>

          {/* Category Tag & Meta */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-xs ${article.tagColor}`}>
                {article.tag}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.date}</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-[#0A2A66] dark:text-white leading-[1.25] tracking-tight">
              {article.title}
            </h1>

            {/* Author Byline & Social Share Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/70 dark:border-slate-800">
              <div className="flex items-center gap-2.5 text-xs font-bold text-slate-600 dark:text-slate-300">
                <div className="w-7 h-7 rounded-full bg-[#109D7B] text-white flex items-center justify-center font-display font-bold text-xs shadow-xs">
                  PZ
                </div>
                <span>{article.author}</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#128C7E] dark:text-[#25D366] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </a>
                <button
                  onClick={handleShare}
                  className="p-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                  aria-label="Share Link"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ═══ 2. Featured Image & Article Body ═══ */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        
        {/* Featured Image */}
        <div className="relative rounded-[32px] overflow-hidden aspect-[16/9] bg-slate-900 border-4 border-slate-100 dark:border-slate-800 shadow-xl group">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-bold drop-shadow-md">
            📍 Captured at Playzone Dhangadhi • Dhangadhi- 03, Kailali, Nepal
          </div>
        </div>

        {/* Executive Summary Callout */}
        <div className="rounded-3xl bg-[#E9F7FC] dark:bg-slate-800/80 p-6 sm:p-7 border-2 border-sky-200 dark:border-slate-700 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-800 dark:text-sky-300">
            <Sparkles className="w-4 h-4 text-sky-600" />
            <span>Guide Summary & Key Takeaways</span>
          </div>
          <p className="text-sm sm:text-base font-sans text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
            {article.excerpt}
          </p>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-10 text-slate-700 dark:text-slate-300 font-sans leading-relaxed text-sm sm:text-base">
          {article.sections.map((sec, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="font-display font-black text-xl sm:text-2xl text-[#0A2A66] dark:text-white tracking-tight leading-snug">
                {sec.heading}
              </h2>

              {sec.paragraphs && sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="leading-relaxed">
                  {p}
                </p>
              ))}

              {sec.bullets && (
                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  {sec.bullets.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                        <h3 className="font-display font-bold text-sm text-[#0A2A66] dark:text-white">
                          {b.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-6.5">
                        {b.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Local Area SEO Keyword Tags Strip */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
            <Tag className="w-3.5 h-3.5" />
            <span>Relevant Local Topics & Keywords:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {article.keywords.map((kw, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold"
              >
                #{kw.replace(/\s+/g, '')}
              </span>
            ))}
          </div>
        </div>

        {/* Local Community Focus Box */}
        <div className="rounded-3xl bg-slate-50 dark:bg-slate-800/90 p-6 sm:p-8 border-2 border-slate-200 dark:border-slate-700 space-y-4">
          <div className="flex items-center gap-2.5 text-[#0A2A66] dark:text-white">
            <MapPin className="w-5 h-5 text-[#FF5364]" />
            <h3 className="font-display font-bold text-base sm:text-lg">
              Serving Families Across Dhangadhi & Sudurpashchim
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Playzone Dhangadhi is located at <strong>Dhangadhi- 03, Kailali, Nepal</strong>. We are readily accessible for visitors coming from Hasanpur, Chauraha, Campus Road, Boradandi, as well as day-trippers from Attariya (15 mins), Mahendranagar (45 mins), Tikapur, and Sukhad.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-center text-xs font-bold">
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
              <span className="text-[#FF5364]">Open 7 Days</span>
              <div className="text-[11px] font-normal text-slate-500">10 AM – 9 PM Daily</div>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600">
              <span className="text-emerald-600">Guarded Parking</span>
              <div className="text-[11px] font-normal text-slate-500">Cars & Bikes Free</div>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-slate-700/60 border border-slate-200 dark:border-slate-600 col-span-2 sm:col-span-1">
              <span className="text-sky-600">Free Parent Entry</span>
              <div className="text-[11px] font-normal text-slate-500">Direct Sightline Lounge</div>
            </div>
          </div>
        </div>

        {/* Interactive Consultation & Discussion Card */}
        <div className="rounded-[32px] bg-gradient-to-br from-[#0A2A66] to-[#071F4D] text-white p-7 sm:p-10 shadow-2xl relative overflow-hidden space-y-5">
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DIRECT INQUIRY & DISCUSSION</span>
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl lg:text-3xl leading-snug !text-white text-white">
              {article.callToAction.headline}
            </h3>
            <p className="text-xs sm:text-sm !text-slate-100 text-slate-100 font-sans max-w-xl leading-relaxed">
              {article.callToAction.subtext}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to book passes or discuss options after reading "${article.title}".`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-primary w-full sm:w-auto px-7 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2 shadow-lg"
              >
                <span>BOOK NOW</span>
              </a>
              <a
                href={getWhatsAppUrl(`Hi Playzone Dhangadhi, I would like to discuss: ${article.callToAction.btnText}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-3d btn-3d-mint w-full sm:w-auto px-6 py-3.5 text-xs font-bold tracking-wide flex items-center justify-center gap-2 text-white shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-white" />
                <span>DISCUSS NOW</span>
              </a>
            </div>
          </div>
        </div>

        {/* ═══ 3. Related Articles ═══ */}
        <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-black text-xl text-[#0A2A66] dark:text-white">
              More Guides for Parents & Gamers
            </h3>
            <Link
              to="/parent-guides"
              className="text-xs font-bold text-[#FF5364] hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                to={`/parent-guides/${rel.slug}`}
                className="group rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl p-5 flex gap-4 items-center transition-all"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-900">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-1">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${rel.tagColor}`}>
                    {rel.tag}
                  </span>
                  <h4 className="font-display font-bold text-xs sm:text-sm text-[#0A2A66] dark:text-white group-hover:text-[#FF5364] line-clamp-2 transition-colors">
                    {rel.title}
                  </h4>
                  <div className="text-[11px] text-slate-400 font-medium">
                    {rel.readTime}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </article>

      {/* ═══ 4. Final CTA Banner ═══ */}
      <CtaBanner />

    </div>
  )
}
