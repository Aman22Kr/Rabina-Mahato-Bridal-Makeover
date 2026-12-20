import { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Bookmark, ArrowRight, RotateCcw, Check } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_LIGHTING_FILTERS,
  PORTFOLIO_STATS,
  PORTFOLIO_ITEMS,
  PORTFOLIO_DEPTH_SECTIONS,
  REEL_PLACEHOLDERS,
} from '../data/portfolioData.js';
import { FAQS } from '../data/servicesData.js';
import { useStudio } from '../context/StudioContext.jsx';
import { Reveal, StaggerGroup, StaggerItem, EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import YouTubePlaceholder from '../components/YouTubePlaceholder.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { ASSETS } from '../data/assets.js';

const PAGE_SIZE = 9;

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [lightingFilter, setLightingFilter] = useState('all');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [sortBy, setSortBy] = useState('featured');
  const [savedOnly, setSavedOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxItem, setLightboxItem] = useState(null);
  const { savedLooks, toggleSavedLook, addSearchTerm } = useStudio();

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PORTFOLIO_CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('all');
    }
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('category');
    else next.set('category', catId);
    setSearchParams(next, { replace: true });
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PORTFOLIO_ITEMS.filter((item) => {
      if (savedOnly && !savedLooks.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (lightingFilter !== 'all' && item.lightingType !== lightingFilter) return false;
      if (!q) return true;
      const haystack = `${item.title} ${item.summary} ${item.categoryLabel} ${item.finish} ${item.technique} ${item.location} ${item.skinType} ${item.undertone} ${item.outfitPalette} ${item.tags.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
    } else if (sortBy === 'title') {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [activeCategory, lightingFilter, query, sortBy, savedOnly, savedLooks]);

  const displayedItems = filteredItems.slice(0, visibleCount);
  const hasMore = displayedItems.length < filteredItems.length;

  const lightboxIndex = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const spotlight = PORTFOLIO_ITEMS[0];
  const isSpotlightSaved = savedLooks.includes(spotlight.id);
  const portfolioFaqs = FAQS.filter((f) => f.category === 'Portfolio' || f.category === 'Products & Hygiene');

  const resetFilters = () => {
    setActiveCategory('all');
    setLightingFilter('all');
    setQuery('');
    setSortBy('featured');
    setSavedOnly(false);
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  return (
    <div>
      {/* Editorial Portfolio Hero */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-10 sm:pt-14 pb-12 border-b border-[#F1DCE3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="text-xs tracking-[0.18em] uppercase text-[#C8215A]"
            >
              Rabina Mahato Portfolio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.06, ease: EDITORIAL_EASE }}
              className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.08] text-[#4A2530]"
            >
              Makeup Portfolio &amp; Curated Looks
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mt-4 text-base sm:text-lg text-[#5C4E52] leading-relaxed max-w-[58ch]"
            >
              Explore 18 categorized demo looks spanning bridal, engagement, party, family, editorial, fashion, groom, and academy classwork. Filter by occasion or lighting and bookmark favorites into your browser moodboard.
            </motion.p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
              >
                Enquire for a Look
              </Link>
              <Link
                to="/experience"
                className="px-6 py-3 text-sm font-medium bg-white border border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530] transition-colors whitespace-nowrap shrink-0"
              >
                Open Look Planner
              </Link>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden min-h-[280px] sm:min-h-[340px]"
          >
            <SafeImage
              src={ASSETS.tealBride}
              alt="Close-up bridal makeup portrait in a teal silk saree by Rabina Mahato"
              loading="eager"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>
        </div>

        {/* Full-Width Portfolio Stats Strip */}
        <div className="mt-10 pt-7 border-t border-[#F1DCE3] grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PORTFOLIO_STATS.map((st) => (
            <div key={st.label}>
              <p className="font-serif text-2xl sm:text-3xl text-[#4A2530] tabular-nums">{st.value}</p>
              <p className="mt-1 text-xs sm:text-sm text-[#5C4E52]">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Filter, Lighting, Search & Sort Toolbar */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-8 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#F1DCE3]">
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#C8215A] font-medium'
                      : 'text-[#5C4E52] hover:text-[#4A2530]'
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-tab-underline"
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-px h-0.5 bg-[#E62E6B]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-none min-w-[200px]">
              <Search className="w-4 h-4 text-[#5C4E52] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                onBlur={() => addSearchTerm(query)}
                placeholder="Search finish, saree, skin..."
                aria-label="Search portfolio looks"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#F1DCE3] text-[#4A2530] placeholder:text-[#5C4E52]/70 focus:border-[#E62E6B] outline-none"
              />
            </div>

            <select
              value={lightingFilter}
              onChange={(e) => {
                setLightingFilter(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by lighting environment"
              className="py-2 px-3 text-sm bg-white border border-[#F1DCE3] text-[#4A2530] focus:border-[#E62E6B] outline-none cursor-pointer"
            >
              {PORTFOLIO_LIGHTING_FILTERS.map((lf) => (
                <option key={lf.id} value={lf.id}>
                  {lf.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort portfolio looks"
              className="py-2 px-3 text-sm bg-white border border-[#F1DCE3] text-[#4A2530] focus:border-[#E62E6B] outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="title">Sort: A – Z</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSavedOnly((v) => !v);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-pressed={savedOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                savedOnly
                  ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
                  : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={savedOnly ? 'currentColor' : 'none'} />
              Saved ({savedLooks.length})
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5C4E52]">
          <span className="tabular-nums">
            Showing {displayedItems.length} of {filteredItems.length} matching looks ({PORTFOLIO_ITEMS.length} total demo entries)
          </span>
          {(activeCategory !== 'all' || lightingFilter !== 'all' || query || savedOnly || sortBy !== 'featured') && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#C8215A] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </section>

      {/* Portfolio Grid with Load More */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-8 sm:py-12">
        {displayedItems.length === 0 ? (
          <div className="border border-[#F1DCE3] bg-white p-12 text-center">
            <h2 className="font-serif text-2xl text-[#4A2530]">No looks match your current filter</h2>
            <p className="mt-2 text-sm text-[#5C4E52]">
              Try clearing your search term, switching lighting filter, or viewing all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-5 py-2.5 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F] cursor-pointer"
            >
              Show All Looks
            </button>
          </div>
        ) : (
          <>
            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {displayedItems.map((item, idx) => (
                <StaggerItem key={item.id} className="h-full" delay={(idx % 3) * 0.05}>
                  <PortfolioCard item={item} onOpenLightbox={setLightboxItem} />
                </StaggerItem>
              ))}
            </StaggerGroup>

            {hasMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-7 py-3 text-sm font-medium bg-white border border-[#4A2530] text-[#4A2530] hover:bg-[#4A2530] hover:text-white transition-colors cursor-pointer"
                >
                  Load More Looks ({filteredItems.length - displayedItems.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Signature Look Breakdown Spotlight */}
      <section className="bg-[#FAF8F4] border-y border-[#F1DCE3] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="mb-8">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Featured Case Study</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Anatomy of a Signature Bridal Look
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#F1DCE3] overflow-hidden">
            <div className="lg:col-span-5 bg-[#FBE9F0] min-h-[340px]">
              <SafeImage
                src={spotlight.image}
                alt={spotlight.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-[#5C4E52]">
                  {spotlight.clientDemoLabel} · {spotlight.skinType} Skin · {spotlight.undertone} Undertone
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530]">
                  {spotlight.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5C4E52]">
                  {spotlight.beforeAfterNotes}
                </p>

                <div className="mt-6 pt-5 border-t border-[#F1DCE3]">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#4A2530] mb-3">
                    Step-by-Step Kit Stack
                  </p>
                  <ul className="space-y-2 text-sm text-[#5C4E52]">
                    {spotlight.productsList.map((p) => (
                      <li key={p} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#F1DCE3]">
                <Link
                  to={`/portfolio/${spotlight.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F]"
                >
                  Open Full Breakdown
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => toggleSavedLook(spotlight.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm border transition-colors cursor-pointer ${
                    isSpotlightSaved
                      ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
                      : 'bg-white border-[#F1DCE3] text-[#4A2530]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSpotlightSaved ? 'currentColor' : 'none'} />
                  {isSpotlightSaved ? 'Saved' : 'Save Look'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* "Frames in Depth" Editorial Sections */}
      <section className="bg-white border-b border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="max-w-3xl mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">About This Portfolio</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Frames in Depth
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C4E52]">
              Each category reflects real event constraints — from bright morning muhurthams and humidity control to studio beauty dishes and unedited macro portraits.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {PORTFOLIO_DEPTH_SECTIONS.map((sec) => (
              <Reveal key={sec.id} className="pt-5 border-t border-[#F1DCE3] flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-[#4A2530]">{sec.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4E52]">{sec.text}</p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => {
                      handleCategoryChange(sec.category);
                      window.scrollTo({ top: 380, behavior: 'smooth' });
                    }}
                    className="text-[#C8215A] hover:underline cursor-pointer"
                  >
                    Filter gallery ↑
                  </button>
                  <Link to={sec.link} className="text-[#4A2530] hover:text-[#C8215A] inline-flex items-center gap-1">
                    {sec.linkLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 pt-10 border-t border-[#F1DCE3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#4A2530]">
                How These Photos Help Your Booking
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5C4E52]">
                Save two or three looks that match the skin finish and eye intensity you feel most confident in, then share them when enquiring. It helps Rabina prepare custom shade references, draping notes, and trial options around your exact celebration.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end gap-3">
              <Link
                to="/saved"
                className="px-5 py-3 text-sm border border-[#4A2530] text-[#4A2530] hover:bg-[#FBE9F0] transition-colors whitespace-nowrap shrink-0"
              >
                Open Moodboard ({savedLooks.length})
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
              >
                Book Now
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process Reels */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16">
        <Reveal className="mb-8">
          <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Behind the Scenes</p>
          <h2 className="mt-2 font-serif text-3xl text-[#4A2530]">Studio Reels &amp; Behind the Scenes</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {REEL_PLACEHOLDERS.map((reel) => (
            <YouTubePlaceholder
              key={reel.id}
              title={reel.title}
              subtitle={reel.subtitle}
              aspect={reel.aspect}
              note={reel.note}
              thumbnail={reel.thumbnail}
            />
          ))}
        </div>
      </section>

      {/* Portfolio FAQ Section */}
      <section className="max-w-[920px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
        <Reveal className="mb-8">
          <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Common Questions</p>
          <h2 className="mt-2 font-serif text-3xl text-[#4A2530]">
            Portfolio &amp; Booking Questions
          </h2>
        </Reveal>
        <FaqAccordion items={portfolioFaqs} />
      </section>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        hasPrev={lightboxIndex > 0}
        hasNext={lightboxIndex >= 0 && lightboxIndex < filteredItems.length - 1}
        onPrev={() => setLightboxItem(filteredItems[lightboxIndex - 1])}
        onNext={() => setLightboxItem(filteredItems[lightboxIndex + 1])}
      />
    </div>
  );
}
