import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, Mail, MapPin, Clock, Search, Bookmark } from 'lucide-react';
import { PRIMARY_NAV, FOOTER_COLUMNS, SERVICE_AREAS, POLICIES_NAV, SITE } from '../data/siteConfig.js';
import { useStudio } from '../context/StudioContext.jsx';
import AdPlaceholder from '../components/AdPlaceholder.jsx';
import CookieModal from '../components/CookieModal.jsx';
import { EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';

export default function SiteLayout({ children, showAd = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { savedLooks, setCookieModalOpen } = useStudio();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1EA] text-[#4A2530]">
      {/* Top Bar Contract: exactly 3 zones (wordmark — 5 nav links — 1 primary CTA) */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 border-b border-[#F1DCE3] ${
          scrolled ? 'bg-[#F4F1EA]/95 backdrop-blur-sm' : 'bg-[#F4F1EA]'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl tracking-tight text-[#4A2530] hover:text-[#C8215A] transition-colors whitespace-nowrap shrink-0"
          >
            {SITE.brandName}
          </Link>

          {/* Zone 2: 5 single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[14px] tracking-wide whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#C8215A] font-medium'
                      : 'text-[#4A2530] hover:text-[#C8215A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-[#E62E6B] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop + mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
            >
              Book Consult
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-[#F1DCE3] bg-white text-[#4A2530] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="lg:hidden overflow-hidden border-t border-[#F1DCE3] bg-[#FAF8F4]"
            >
              <nav aria-label="Mobile navigation" className="px-5 py-5 flex flex-col gap-1">
                {PRIMARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-2.5 text-base border-b border-[#F1DCE3]/60 ${
                        isActive ? 'text-[#C8215A] font-medium' : 'text-[#4A2530]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <Link to="/about-us" className="py-2.5 text-base border-b border-[#F1DCE3]/60 text-[#4A2530]">
                  About Rabina
                </Link>
                <Link to="/experience" className="py-2.5 text-base border-b border-[#F1DCE3]/60 text-[#4A2530]">
                  Look Lab &amp; Studio
                </Link>
                <Link to="/testimonials" className="py-2.5 text-base border-b border-[#F1DCE3]/60 text-[#4A2530]">
                  Testimonials
                </Link>
                <Link to="/faq" className="py-2.5 text-base border-b border-[#F1DCE3]/60 text-[#4A2530]">
                  FAQ
                </Link>
                <div className="pt-4 grid grid-cols-2 gap-3">
                  <Link
                    to="/search"
                    className="inline-flex items-center justify-center gap-2 py-2.5 border border-[#F1DCE3] bg-white text-sm text-[#4A2530]"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </Link>
                  <Link
                    to="/saved"
                    className="inline-flex items-center justify-center gap-2 py-2.5 border border-[#F1DCE3] bg-white text-sm text-[#4A2530]"
                  >
                    <Bookmark className="w-4 h-4" />
                    Saved ({savedLooks.length})
                  </Link>
                </div>
                <Link
                  to="/contact"
                  className="mt-3 py-3 text-center text-sm font-medium bg-[#E62E6B] text-white"
                >
                  Book a Consultation
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content with Route Transition */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Compact Reusable Advertisement Placeholder */}
      {showAd && <AdPlaceholder />}

      {/* Blush Signature Footer Matching Reference Site */}
      <footer className="relative bg-[#FBE9F0] text-[#4A2530] border-t border-[#F1DCE3] overflow-hidden">
        <div className="h-1 bg-[#E62E6B]" />
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-14 sm:pt-18 pb-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="sm:col-span-2 lg:col-span-4">
              <Link to="/" className="font-serif text-2xl sm:text-3xl text-[#4A2530] tracking-tight">
                {SITE.brandName}
              </Link>
              <p className="mt-4 text-sm sm:text-[15px] text-[#5C4E52] leading-relaxed max-w-sm">
                Bridal, engagement, party, and editorial makeup artistry that reads luminous on camera and feels effortless in person.
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#4A2530]">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.6} />
                  <a href={SITE.phoneHref} className="hover:text-[#C8215A] transition-colors">
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.6} />
                  <a href={`mailto:${SITE.email}`} className="hover:text-[#C8215A] transition-colors break-all">
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.6} />
                  <span className="text-[#5C4E52]">{SITE.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.6} />
                  <span className="text-[#5C4E52]">{SITE.hours}</span>
                </li>
              </ul>
            </div>

            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="lg:col-span-2">
                <h2 className="font-serif text-lg text-[#4A2530] mb-4">{col.title}</h2>
                <ul className="space-y-2.5 text-sm text-[#5C4E52]">
                  {col.links.map((link) => (
                    <li key={link.to + link.label}>
                      <Link
                        to={link.to}
                        className="hover:text-[#C8215A] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="lg:col-span-2">
              <h2 className="font-serif text-lg text-[#4A2530] mb-4">Quick Tools</h2>
              <ul className="space-y-2.5 text-sm text-[#5C4E52]">
                <li>
                  <Link to="/search" className="hover:text-[#C8215A] transition-colors">
                    Global Search
                  </Link>
                </li>
                <li>
                  <Link to="/saved" className="hover:text-[#C8215A] transition-colors">
                    Saved Moodboard ({savedLooks.length})
                  </Link>
                </li>
                <li>
                  <Link to="/experience" className="hover:text-[#C8215A] transition-colors">
                    Look Planner Tool
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCookieModalOpen(true)}
                    className="hover:text-[#C8215A] transition-colors cursor-pointer text-left"
                  >
                    Storage Preferences
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#F1DCE3]">
            <p className="text-xs text-[#5C4E52] leading-relaxed">
              <span className="font-medium text-[#4A2530]">Areas served:</span>{' '}
              {SERVICE_AREAS.join(' · ')}
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-[#F1DCE3] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#5C4E52]">
            <p>
              © {new Date().getFullYear()} {SITE.fullBrandName}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {POLICIES_NAV.map((p) => (
                <Link key={p.slug} to={`/policies/${p.slug}`} className="hover:text-[#C8215A] transition-colors">
                  {p.title}
                </Link>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[11px] text-[#5C4E52]/90 max-w-4xl leading-relaxed">
            {SITE.disclaimerNote}
          </p>
        </div>
      </footer>

      <CookieModal />
    </div>
  );
}
