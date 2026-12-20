import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StudioProvider } from './context/StudioContext.jsx';
import SiteLayout from './layouts/SiteLayout.jsx';

import HomePage from './pages/HomePage.jsx';
import PortfolioPage from './pages/PortfolioPage.jsx';
import PortfolioDetailPage from './pages/PortfolioDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import AcademyPage from './pages/AcademyPage.jsx';
import ExperiencePage from './pages/ExperiencePage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogDetailPage from './pages/BlogDetailPage.jsx';
import TestimonialsPage from './pages/TestimonialsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import SearchPage from './pages/SearchPage.jsx';
import SavedPage from './pages/SavedPage.jsx';
import FaqPage from './pages/FaqPage.jsx';
import PolicyPage from './pages/PolicyPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StudioProvider>
        <HashRouter>
          <SiteLayout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:slug" element={<PortfolioDetailPage />} />
              <Route path="/about-us" element={<AboutPage />} />
              <Route path="/about" element={<Navigate to="/about-us" replace />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/bridal-makeup-bangalore" element={<Navigate to="/services/bridal-makeup" replace />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/academy" element={<AcademyPage />} />
              <Route path="/makeup-course-training-bangalore" element={<Navigate to="/academy" replace />} />
              <Route path="/self-grooming-classes" element={<Navigate to="/academy#self-grooming" replace />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/look-lab" element={<Navigate to="/experience" replace />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/saved" element={<SavedPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/policies/:slug" element={<PolicyPage />} />
              <Route path="/privacy" element={<Navigate to="/policies/privacy" replace />} />
              <Route path="/terms" element={<Navigate to="/policies/terms" replace />} />
              <Route path="/refund" element={<Navigate to="/policies/refund" replace />} />
              <Route path="/disclaimer" element={<Navigate to="/policies/disclaimer" replace />} />
              <Route path="/cookies" element={<Navigate to="/policies/cookies" replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </SiteLayout>
        </HashRouter>
      </StudioProvider>
    </MotionConfig>
  );
}
