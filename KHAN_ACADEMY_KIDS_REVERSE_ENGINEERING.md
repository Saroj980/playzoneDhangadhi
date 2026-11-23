# Khan Academy Kids (`https://www.khanacademy.org/kids`) — Frontend Reverse-Engineering Report & Implementation Blueprint

*Extracted via REA MCP (CDP DOM Inspector, Accessibility Tree, Computed Styles & Visual Artifact Capture)*

---

## 1. Exact Page Structure, Grid Layout, Spacing, Navigation Bar & Footer

### Top-to-Bottom Document Hierarchy
```text
┌────────────────────────────────────────────────────────────────────────┐
│ 1. NAVBAR (Sticky, Pure White #FFFFFF, Container: max-w-[1280px])       │
│    [Logo: Khan Academy Kids]  [Schools & Districts ▾] [Resources ▾]   │
│                               [Contact Us]  [School Login / CTA Button]│
├────────────────────────────────────────────────────────────────────────┤
│ 2. HERO SECTION (Padding: 0 64px 60px, Clean White #FFFFFF)            │
│    Headline: "Joyful Learning Starts Here!"                            │
│    Subtitle: "Inspire a lifetime of learning and discovery..."          │
│    CTA: [Download the App Badges: App Store, Google Play, Amazon]      │
│    Right Graphic: App mockup + 5 Character Mascots (Kodi, Ollo, Reya)   │
├────────────────────────────────────────────────────────────────────────┤
│ 3. VIDEO / INTERACTIVE SHOWCASE (Background: Pastel Lemon #FFF9D7)     │
│    Padding: 80px 64px | Responsive 16:9 Lightbox Trigger               │
│    Copy: "Watch how our fun learning games and story-based lessons..." │
├────────────────────────────────────────────────────────────────────────┤
│ 4. VALUE PROPOSITION SECTION (Background: Soft Sky #EBF9FF)            │
│    Padding: 80px 32px | 5 Pillar Cards (Grid: 1-col mobile, 3-col lg)  │
│    1. Built for early learners  2. Joyful and engaging                 │
│    3. 100% free - forever       4. Developed by experts                │
│    5. Classroom-ready features                                         │
├────────────────────────────────────────────────────────────────────────┤
│ 5. INSIDE THE APP SECTION (Background: Pastel Lemon #FFF9D7)          │
│    Padding: 80px 64px | 2-Column Split Showcase                        │
│    Left: Curriculum details (Math, Reading, Logic, Books, Offline)    │
│    Right: Live App Screen Slider / Floating Card Stack                 │
├────────────────────────────────────────────────────────────────────────┤
│ 6. TESTIMONIAL SLIDER (Background: Soft Cloud #E9F7FC)                 │
│    Padding: 80px 32px | Interactive Review Carousel                    │
│    Quotes: Kindergarten Teacher & Parent Testimonials + Star Ratings   │
├────────────────────────────────────────────────────────────────────────┤
│ 7. AWARDS & CREDIBILITY BAR (Background: Pure White #FFFFFF)           │
│    Padding: 60px 64px | Row of 4 Badges: Common Sense Media,          │
│    Children's Tech Review, Parents' Choice Gold, Apple Editors' Choice │
├────────────────────────────────────────────────────────────────────────┤
│ 8. LATEST ARTICLES & RESEARCH (Background: Pure White #FFFFFF)         │
│    Padding: 60px 32px | 3-Card Article Grid with [Learn More] buttons  │
├────────────────────────────────────────────────────────────────────────┤
│ 9. FAQ ACCORDION (Background: #F4FAFC / White)                         │
│    Collapsible Questions (Is it really free?, Ages, Setup, COPPA)      │
├────────────────────────────────────────────────────────────────────────┤
│ 10. FINAL CTA BANNER (Background: #EBF9FF or #FFF9D7)                  │
│     "Let's start learning!" + App Store Download Badges                │
├────────────────────────────────────────────────────────────────────────┤
│ 11. GLOBAL FOOTER (Background: Navy Blue #0A2A66, Text: #FFFFFF)       │
│     Padding: 40px 24px 80px | 4-Column Grid: Nonprofit Mission,        │
│     Partners, Social Links, Legal & Cookie Settings                    │
└────────────────────────────────────────────────────────────────────────┘
```

### Layout Grid & Spacing Measurements
- **Page Container**: Max-width `1280px` (`max-w-7xl`), centered with auto margins.
- **Horizontal Viewport Padding**:
  - Desktop (`lg`/`xl`): `64px` (`px-16`)
  - Tablet (`md`): `32px` (`px-8`)
  - Mobile (`sm`): `16px` to `20px` (`px-4` to `px-5`)
- **Vertical Section Spacing**: Standard section padding is `80px 0` (`py-20`), with compact sub-sections at `60px 0` (`py-16`).
- **Card Spacing / Grid Gaps**: `24px` to `32px` (`gap-6` to `gap-8`).

---

## 2. Color Palette, Typography & Component Styling

### Color Palette (Hex Codes Extracted via CDP Computed Styles)

| Color Name | Hex Code | Computed RGB | Usage on Khan Academy Kids |
|---|---|---|---|
| **Pure Canvas White** | `#FFFFFF` | `rgb(255, 255, 255)` | Navbar background, main page body, card backgrounds |
| **Pastel Lemon Yellow** | `#FFF9D7` | `rgb(255, 249, 215)` | Video section & "Inside the App" section background |
| **Soft Sky Blue** | `#EBF9FF` | `rgb(235, 249, 255)` | Value proposition & curriculum section background |
| **Soft Cloud Aqua** | `#E9F7FC` | `rgb(233, 247, 252)` | Testimonial carousel section background |
| **Mint / Forest Green** | `#109D7B` | `rgb(16, 157, 123)` | Primary interactive buttons ("Learn More"), success tags |
| **Deep Trust Navy** | `#0A2A66` | `rgb(10, 42, 102)` | Global Footer background, header CTA button, heading accents |
| **Charcoal Primary Text** | `#231F20` | `rgb(35, 31, 32)` | Body paragraph text, standard links |
| **Deep Slate Text** | `#333333` | `rgb(51, 51, 51)` | Secondary text, descriptions |
| **Muted Grey Text** | `#4F4C4D` | `rgb(79, 76, 77)` | Captions, footnotes, subtext |

### Typography

1. **Headings & Bubbly Text**:
   - **Font Family**: `"Fredoka", sans-serif` *(Google Font)*
   - **H1 (Hero Display)**: `48px` to `56px` (`3rem` to `3.5rem`), Weight: `700` (Bold), Line-Height: `1.15`
   - **H2 (Section Titles)**: `36px` to `42px` (`2.25rem` to `2.625rem`), Weight: `700`, Line-Height: `1.2`
   - **H3 (Card Titles)**: `22px` to `26px` (`1.375rem` to `1.625rem`), Weight: `600` (Semi-Bold), Line-Height: `1.25`
2. **Body Copy & Navigation**:
   - **Font Family**: `"Plus Jakarta Sans", sans-serif`
   - **Nav Links**: `16px` (`1rem`), Weight: `600` / `500`, Line-Height: `24px`, Color: `#231F20` / `#0A2A66`
   - **Body Regular**: `16px` to `18px`, Weight: `400` (Regular), Line-Height: `26px` to `28px`, Color: `#333333`
   - **Small Badges & Tooltips**: `12px` to `14px`, Weight: `600`, Letter-Spacing: `0.02em`

### Button Specifications
1. **Primary Action Button ("Learn More")**:
   - Background: `#109D7B` (Mint Green)
   - Text: `#FFFFFF`
   - Font: `"Fredoka", sans-serif`, `20px` - `24px`, Weight `600`
   - Border Radius: `12px` (`rounded-xl`)
   - Padding: `8px 24px`
   - Shadow: Tactile subtle shadow `0 4px 0 #0D8265`
2. **Header Action Button ("School Login / Download")**:
   - Background: `#0A2A66` (Navy Blue)
   - Text: `#FFFFFF`
   - Font: `"Plus Jakarta Sans", sans-serif`, `16px`, Weight `600`
   - Border Radius: `12px` (`rounded-xl`)
   - Padding: `12px 20px`

### Card Specifications
- **Border Radius**: `16px` to `24px` (`rounded-2xl` to `rounded-3xl`)
- **Card Background**: Pure White (`#FFFFFF`) with subtle pastel borders (`border-2 border-[#E2F0F7]`)
- **Card Shadows**: Soft offset shadow: `box-shadow: 0 4px 20px rgba(10, 42, 102, 0.06);`

---

## 3. Mapping Reusable UI Sections

1. **`Navbar`**:
   - Pure white background (`#FFFFFF`), sticky with subtle drop shadow on scroll.
   - Brand logo on left, centered navigation dropdowns (`Schools & Districts`, `Resources`, `Contact Us`), and right-aligned CTA button (`School Login`).
2. **`HeroBanner`**:
   - Clean white background with soft pastel vector blobs.
   - Two-column responsive layout: left headline + subtext + official App Store / Google Play / Amazon download badges; right floating tablet app preview surrounded by character illustrations.
3. **`AppStoreBadgeGroup`**:
   - High-contrast SVG/PNG badge group for Apple App Store, Google Play Store, and Amazon Appstore with hover scale micro-interactions.
4. **`CharacterShowcaseCard` / `PillarCard`**:
   - Rounded 24px cards featuring mascot artwork, title in Fredoka, 3 concise benefit bullets, and a distinct theme-colored accent strip.
5. **`AudienceTabs` (Parent vs Educator)**:
   - Tab switcher toggling between home-based early learning resources (screen time guidance, printable activity packs) and classroom educator tools (dashboard, standards alignment, student assignments).
6. **`TestimonialSlider`**:
   - Horizontal sliding carousel on soft cloud background (`#E9F7FC`), displaying teacher/parent quote, reviewer role, school/district name, and 5-star rating stars.
7. **`FaqAccordion`**:
   - Collapsible rounded panel with chevron icon animation, smooth height transition on open.
8. **`Footer`**:
   - Full-width dark navy (`#0A2A66`) container with 501(c)(3) mission statement, partner logos, social links, newsletter signup, and accessibility/cookie settings.

---

## 4. Interactive Behavior & Motion (Scroll & Hover)

1. **Navbar Scroll State**:
   - Starts transparent/flat on initial load; adds `backdrop-blur-md`, `bg-white/95`, and `box-shadow: 0 2px 10px rgba(0,0,0,0.06)` when `scrollY > 20px`.
2. **Button Hover States**:
   - Buttons feature a 3D tactile press motion: `transform: translateY(-2px)` on hover with increased shadow depth, and `transform: translateY(2px)` on `:active` with shadow compression.
3. **Card Hover States**:
   - Value prop cards gently elevate `transform: translateY(-6px)` with a smooth transition (`transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)`).
4. **Accordion Motion**:
   - Height animated using CSS grid `grid-template-rows: 0fr -> 1fr` or Framer Motion `animate={{ height: "auto" }}` for zero jank.
5. **Character Mascots Motion**:
   - Subtle floating bounce keyframe (`@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }`).

---

## 5. Step-by-Step Implementation Plan for Local Recreation

### Step 1: Design System & Fonts Setup
- Add Google Fonts to `index.html`:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  ```
- Configure Tailwind tokens:
  ```js
  colors: {
    'khan-white': '#FFFFFF',
    'khan-lemon': '#FFF9D7',
    'khan-sky': '#EBF9FF',
    'khan-cloud': '#E9F7FC',
    'khan-green': '#109D7B',
    'khan-navy': '#0A2A66',
    'khan-dark': '#231F20',
  },
  fontFamily: {
    display: ['Fredoka', 'sans-serif'],
    sans: ['"Plus Jakarta Sans"', 'sans-serif'],
  }
  ```

### Step 2: Implement Reusable Components
- `Navbar.jsx`: Single-tier pure white header with logo, dropdown menus, and `#0A2A66` CTA.
- `WaveDivider.jsx`: Smooth SVG waves between `#FFFFFF`, `#FFF9D7`, and `#EBF9FF` sections.
- `BubblyButton.jsx`: Reusable tactile buttons supporting green, navy, and outline variants.
- `AppBadges.jsx`: Reusable download badge group.

### Step 3: Implement Core Sections
1. `HeroSection.jsx`: White background, headline in Fredoka, app store badges, mascot illustrations.
2. `ValuePropsSection.jsx`: 5 rounded cards on `#EBF9FF` background.
3. `InsideAppSection.jsx`: Split view with feature tabs and interactive preview on `#FFF9D7`.
4. `TestimonialSection.jsx`: Carousel on `#E9F7FC` with next/prev buttons.
5. `FaqSection.jsx`: Expandable accordion with smooth open/close.
6. `Footer.jsx`: Navy blue `#0A2A66` footer with full navigation and links.

### Step 4: Verification & Polish
- Ensure mobile responsiveness across `375px`, `768px`, and `1440px`.
- Verify light/dark theme contrast.
- Run automated build checks (`npm run build`).

