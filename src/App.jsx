import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import Layout from './components/Layout.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

// Multi-Page Views
import HomePage from './pages/HomePage.jsx'
import SoftPlayPage from './pages/SoftPlayPage.jsx'
import ArcadeVrPage from './pages/ArcadeVrPage.jsx'
import RestaurantPage from './pages/RestaurantPage.jsx'
import PartiesPage from './pages/PartiesPage.jsx'
import PackagesPage from './pages/PackagesPage.jsx'
import ParentGuidesPage from './pages/ParentGuidesPage.jsx'
import BlogDetailPage from './pages/BlogDetailPage.jsx'
import VisitUsPage from './pages/VisitUsPage.jsx'

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <main className="relative z-10 bg-white text-[#231F20] flex-1">
              <Routes>
                {/* 1. Home Landing Page (Exact 11 Khan Kids Sequential Sections) */}
                <Route path="/" element={<HomePage />} />

                {/* 2. Junior Soft Play Kingdom Deep-Dive */}
                <Route path="/soft-play" element={<SoftPlayPage />} />

                {/* 3. Arcade & VR Arena Deep-Dive */}
                <Route path="/arcade-vr" element={<ArcadeVrPage />} />

                {/* 4. Family Restaurant & Cafe Deep-Dive */}
                <Route path="/restaurant" element={<RestaurantPage />} />

                {/* 5. VIP Birthday Suites & Celebrations */}
                <Route path="/parties" element={<PartiesPage />} />

                {/* 6. Comprehensive Packages & Passes Planner */}
                <Route path="/packages" element={<PackagesPage />} />

                {/* 7. Parent Guides, Early Learning & News */}
                <Route path="/parent-guides" element={<ParentGuidesPage />} />
                <Route path="/parent-guides/:slug" element={<BlogDetailPage />} />
                <Route path="/blog/:slug" element={<BlogDetailPage />} />
                <Route path="/blog" element={<Navigate to="/parent-guides" replace />} />

                {/* 8. Visit Us, Map, Operating Hours & Contact */}
                <Route path="/visit" element={<VisitUsPage />} />

                {/* Fallback to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
          </Layout>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
