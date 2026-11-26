import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Utensils, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  Coffee, 
  Pizza, 
  Heart,
  Star,
  Users,
  UtensilsCrossed,
  Flame
} from 'lucide-react'
import WaveDivider from '../components/WaveDivider.jsx'
import CtaBanner from '../components/CtaBanner.jsx'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

const menuCategories = [
  {
    id: 'pizzas',
    name: 'Stone-Baked Pizzas',
    icon: Pizza,
    items: [
      { name: 'Four Cheese Margherita', desc: 'Fresh mozzarella, parmesan, gouda, and aromatic basil leaves.', tag: 'Bestseller' },
      { name: 'Loaded BBQ Chicken Pizza', desc: 'Smoked chicken cubes, bell peppers, sweet corn, and BBQ glaze.', tag: 'Chef Choice' },
      { name: 'Veggie Paradise Supreme', desc: 'Crisp bell peppers, black olives, mushrooms, and sweet onions.', tag: 'Pure Veg' },
      { name: 'Pepperoni & Sausage Crunch', desc: 'Spicy chicken pepperoni, sausage chunks, and melted mozzarella.', tag: 'Favorites' }
    ]
  },
  {
    id: 'burgers',
    name: 'Burgers & Wraps',
    icon: UtensilsCrossed,
    items: [
      { name: 'Crispy Zinger Chicken Burger', desc: 'Golden crunchy chicken breast, crisp lettuce, and spicy mayo.', tag: 'Hot & Crispy' },
      { name: 'Double Cheese Smash Burger', desc: 'Two juicy beef/chicken patties, double melted cheddar & pickles.', tag: 'Popular' },
      { name: 'Spicy Paneer Tikka Wrap', desc: 'Charcoal-grilled spiced paneer cubes wrapped in warm tortilla.', tag: 'Veg Special' },
      { name: 'Playzone Junior Sliders', desc: 'Pair of mini cheesy chicken burgers perfect for little hands.', tag: 'Kids Favorite' }
    ]
  },
  {
    id: 'momos',
    name: 'Momos & Finger Bites',
    icon: Flame,
    items: [
      { name: 'Steamed Chicken Kothey Momos', desc: 'Authentic Nepalese dumplings pan-seared with spicy tomato sesame chutney.', tag: 'Local Legend' },
      { name: 'Jhol Momo Special (Spicy Soup)', desc: 'Steaming hot dumplings served in flavorful soybean and sesame gravy.', tag: 'Traditional' },
      { name: 'Loaded Cheesy French Fries', desc: 'Crispy skin-on fries drizzled with melted cheddar and jalapeño mayo.', tag: 'Shareable' },
      { name: 'Crispy Chicken Popcorn', desc: 'Bite-sized seasoned chicken nuggets served with honey mustard.', tag: 'Kids Love' }
    ]
  },
  {
    id: 'drinks',
    name: 'Shakes & Coffee',
    icon: Coffee,
    items: [
      { name: 'Oreo Blast Thick Shake', desc: 'Crushed Oreos blended with rich chocolate fudge and vanilla ice cream.', tag: 'Sweet Tooth' },
      { name: 'Fresh Mango Mint Mocktail', desc: 'Refreshing tropical mango cooler with crushed mint and lemon soda.', tag: 'Chilled' },
      { name: 'Caramel Hazelnut Cappuccino', desc: 'Freshly brewed espresso with steamed frothy milk and caramel drizzle.', tag: 'Barista' },
      { name: 'Fresh Fruit Smoothie Bowl', desc: 'Banana, seasonal berries, honey, and chia seed yogurt blend.', tag: 'Healthy' }
    ]
  }
]

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <div className="pt-20 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
      
      {/* ═══ 1. Hero Section (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-14 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-200 dark:border-amber-900/60 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
                <Utensils className="w-4 h-4 text-amber-500" />
                <span>MODERN CAFE, DINING & OUTDOOR GARDEN • ALL AGES</span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0A2A66] tracking-tight leading-[1.15]">
                Modern Cafe & <span className="text-[#FFB800]">Garden Lounge!</span>
              </h1>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Not just for families—our warm wood-lit Cafe and open-air Outdoor Garden are built for teenagers, adults, and families alike! Enjoy barista coffee, masala tea, stone-baked pizzas, burgers, momos, and chill evening vibes.
              </p>

              {/* 3D Action Buttons */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to discuss and book the Family Feast Combo.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-gold w-full sm:w-auto px-7 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 shadow-md"
                >
                  <Utensils className="w-4 h-4" />
                  <span>DISCUSS FAMILY FEAST COMBO</span>
                </a>

                <a
                  href={getWhatsAppUrl('Hi Playzone Dhangadhi, I would like to reserve a table at the restaurant.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d btn-3d-white w-full sm:w-auto px-6 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wide flex items-center justify-center gap-2 border border-slate-200"
                >
                  <ArrowRight className="w-4 h-4 text-[#FF5364]" />
                  <span>BOOK NOW</span>
                </a>
              </div>

              {/* Trust Checkmarks */}
              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-5 text-xs font-bold text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Food-Grade Hygienic Kitchen</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Toddler High Chairs Available</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>100% Halal & Vegetarian Options</span>
                </div>
              </div>
            </div>

            {/* Right Mascot & Photo Graphic */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[36px] bg-white dark:bg-slate-800 p-5 sm:p-6 shadow-2xl border-4 border-slate-100 dark:border-slate-700">
                <div className="relative rounded-[28px] overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                  <img
                    src="/images/family_dining.jpg"
                    alt="Family Restaurant"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  
                  {/* Mascot PNG Cutout */}
                  <div className="absolute bottom-2 right-4 h-40 sm:h-48 w-auto pointer-events-none filter drop-shadow-xl">
                    <img
                      src="/images/png/dining_hero.png"
                      alt="Chef Bella"
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/95 dark:bg-slate-900/95 text-slate-900 dark:text-white text-xs font-bold shadow-md flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
                        <Utensils className="w-3.5 h-3.5" />
                      </div>
                      <span>Chef Bella (Family Cuisine)</span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 text-white max-w-[200px]">
                    <p className="text-xs font-bold leading-tight drop-shadow-md">
                      "Stone-baked pizzas, burgers & sweet treats for the whole family!"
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

      {/* ═══ 2. Interactive Menu Tabs (Pastel Lemon #FFF9D7) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-[#FFF9D7] dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-100 dark:bg-amber-950/40 border border-amber-300 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Utensils className="w-4 h-4 text-amber-800" />
              <span>FRESHLY PREPARED ON ORDER</span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#0A2A66] leading-snug">
              Explore Our <span className="text-[#FFB800]">Delicious Menu</span>
            </h2>

            {/* Menu Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              {menuCategories.map((cat, idx) => {
                const isActive = activeCategory === idx
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(idx)}
                    className={`px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2.5 cursor-pointer ${
                      isActive
                        ? 'btn-3d btn-3d-gold text-slate-900 scale-105'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-amber-50 shadow-sm border border-amber-200'
                    }`}
                  >
                    <cat.icon className="w-4 h-4" />
                    <span>{cat.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Menu Items Grid */}
          <div className="mt-12 sm:mt-14 max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={menuCategories[activeCategory].id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="grid sm:grid-cols-2 gap-6"
              >
                {menuCategories[activeCategory].items.map((item, i) => (
                  <div
                    key={i}
                    className="p-6 rounded-[28px] bg-white dark:bg-slate-800 border-2 border-amber-200/80 dark:border-slate-700 shadow-md flex justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-base text-[#0A2A66]">
                          {item.name}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold uppercase">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

        {/* Wave into Pure White Perks Section */}
        <WaveDivider fillColor="text-white dark:text-[#0B0F19]" className="mt-10 sm:mt-12 -mb-1 block" />
      </section>

      {/* ═══ 3. Family Dining Perks (Pure White #FFFFFF) ═══ */}
      <section className="relative pt-10 sm:pt-12 lg:pt-14 pb-0 bg-white dark:bg-[#0B0F19] text-[#231F20] dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-[40px] bg-white dark:bg-slate-800 p-8 sm:p-12 border-4 border-white dark:border-slate-700 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-6 space-y-4">
                <span className="px-3.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold uppercase tracking-wider border border-amber-200">
                  RELAX & UNWIND
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A2A66] leading-snug">
                  Parents Relax While Children Play Safely
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base font-sans leading-relaxed">
                  Our dining room features clear sightlines into the supervised junior soft play area and arcade lounge. Parents can savor hot cappuccinos or fresh meals while children enjoy supervised activities.
                </p>
                <div className="pt-2">
                  <Link
                    to="/packages"
                    className="btn-3d btn-3d-gold px-7 py-3 text-xs font-bold tracking-wide inline-flex items-center gap-2"
                  >
                    <span>DISCUSS DINING & COMBOS</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-2 gap-4 text-center">
                <div className="p-5 rounded-2xl bg-amber-50 dark:bg-slate-700/60 border border-amber-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-amber-500">100%</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Fresh Ingredients</div>
                </div>
                <div className="p-5 rounded-2xl bg-rose-50 dark:bg-slate-700/60 border border-rose-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-[#FF5364]">150+</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Guest Capacity</div>
                </div>
                <div className="p-5 rounded-2xl bg-sky-50 dark:bg-slate-700/60 border border-sky-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-sky-500">Free</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">High-Speed WiFi</div>
                </div>
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-slate-700/60 border border-emerald-100 space-y-1">
                  <div className="font-display font-bold text-2xl sm:text-3xl text-emerald-500">A+</div>
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-300">Hygiene Inspection</div>
                </div>
              </div>

            </div>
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

