import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Search } from 'lucide-react';
import {
  SERVICES,
  SERVICE_PACKAGES,
  SERVICE_ADDONS,
  HD_VS_AIRBRUSH,
  FAQS,
} from '../data/servicesData.js';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';

export default function ServicesPage() {
  const categories = ['All', 'Wedding', 'Pre-Wedding', 'Events', 'Family', 'Commercial', 'Consultation'];
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  // Interactive demo price estimator state
  const [estServiceSlug, setEstServiceSlug] = useState('bridal-makeup');
  const [airbrushUpgrade, setAirbrushUpgrade] = useState(false);
  const [includeTrial, setIncludeTrial] = useState(false);
  const [includeGroom, setIncludeGroom] = useState(false);
  const [earlyCall, setEarlyCall] = useState(false);
  const [familyCount, setFamilyCount] = useState(0);
  const [prePleatCount, setPrePleatCount] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (selectedCat !== 'All' && s.category !== selectedCat) return false;
      if (!q) return true;
      return `${s.title} ${s.summary} ${s.category} ${s.idealFor}`.toLowerCase().includes(q);
    });
  }, [selectedCat, query]);

  const estimateTotal = useMemo(() => {
    const base = SERVICES.find((s) => s.slug === estServiceSlug)?.basePriceNumeric || 0;
    let total = base;
    if (airbrushUpgrade && estServiceSlug !== 'airbrush-makeup') total += 5000;
    if (includeTrial && estServiceSlug !== 'makeup-trial') total += 7500;
    if (includeGroom && estServiceSlug !== 'groom-makeup') total += 6500;
    if (earlyCall) total += 2000;
    total += familyCount * 7500;
    total += prePleatCount * 1200;
    return total;
  }, [estServiceSlug, airbrushUpgrade, includeTrial, includeGroom, earlyCall, familyCount, prePleatCount]);

  const selectedServiceObj = SERVICES.find((s) => s.slug === estServiceSlug) || SERVICES[0];

  const estimatorSummary = [
    selectedServiceObj.shortTitle,
    airbrushUpgrade && estServiceSlug !== 'airbrush-makeup' ? 'Airbrush Upgrade' : null,
    includeTrial && estServiceSlug !== 'makeup-trial' ? 'Trial Session' : null,
    includeGroom && estServiceSlug !== 'groom-makeup' ? 'Groom Grooming' : null,
    familyCount > 0 ? `${familyCount} Family Look(s)` : null,
    prePleatCount > 0 ? `${prePleatCount} Saree Pre-Pleat(s)` : null,
    earlyCall ? 'Early Call-Time' : null,
    `Demo Estimate: ₹${estimateTotal.toLocaleString('en-IN')}`,
  ]
    .filter(Boolean)
    .join(' · ');

  const serviceFaqs = FAQS.filter((f) => f.category === 'Services' || f.category === 'Booking');

  return (
    <div>
      {/* Header & Filter Bar */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-12 pb-12 border-b border-[#F1DCE3]">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Services &amp; Pricing</p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.08] text-[#4A2530] max-w-3xl">
          Bridal, Event &amp; Editorial Makeup Services
        </h1>
        <p className="mt-4 text-base text-[#5C4E52] leading-relaxed max-w-[62ch]">
          Browse all 12 makeup, hairstyling, trial, and grooming services with session timelines, curated packages, and an indicative demo quote estimator. All prices shown are illustrative sample figures.
        </p>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCat === cat
                    ? 'bg-[#4A2530] border-[#4A2530] text-white'
                    : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative min-w-[230px]">
            <Search className="w-4 h-4 text-[#5C4E52] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services..."
              aria-label="Search makeup services"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#F1DCE3] text-[#4A2530] focus:border-[#E62E6B] outline-none"
            />
          </div>
        </div>

        <p className="mt-4 text-xs text-[#5C4E52] tabular-nums">
          Showing {filtered.length} of {SERVICES.length} services
        </p>
      </section>

      {/* Services Grid */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
        {filtered.length === 0 ? (
          <div className="p-12 bg-white border border-[#F1DCE3] text-center">
            <p className="font-serif text-2xl text-[#4A2530]">No services match your search</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCat('All');
              }}
              className="mt-4 px-5 py-2.5 text-sm bg-[#E62E6B] text-white cursor-pointer"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((service, idx) => (
              <StaggerItem
                key={service.slug}
                delay={(idx % 3) * 0.05}
                className="bg-white border border-[#F1DCE3] flex flex-col overflow-hidden"
              >
                <Link to={`/services/${service.slug}`} className="aspect-[4/3] overflow-hidden bg-[#FBE9F0] block shrink-0">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs text-[#5C4E52]">
                      {service.category} · {service.duration} ·{' '}
                      <span className="text-[#C8215A] font-medium tabular-nums">
                        From {service.startingPrice}
                      </span>
                    </p>
                    <h2 className="mt-2 font-serif text-2xl text-[#4A2530] leading-snug">
                      <Link to={`/services/${service.slug}`} className="hover:text-[#C8215A] transition-colors">
                        {service.title}
                      </Link>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C4E52]">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#4A2530]">
                      {service.inclusions.slice(0, 3).map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#F1DCE3] flex items-center justify-between gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-[#4A2530] hover:text-[#C8215A]"
                    >
                      Timeline &amp; details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                      className="px-3.5 py-2 text-xs font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </section>

      {/* Curated Wedding Packages */}
      <section className="bg-white border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Demo Packages</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Popular Bridal &amp; Family Bundles
            </h2>
            <p className="mt-3 text-sm text-[#5C4E52] leading-relaxed">
              Illustrative packages combining ceremony makeup, hairstyling, draping, and coordinated family scheduling.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SERVICE_PACKAGES.map((pkg) => (
              <StaggerItem
                key={pkg.id}
                className={`p-7 sm:p-8 flex flex-col justify-between border ${
                  pkg.featured
                    ? 'bg-[#FBE9F0]/65 border-[#E62E6B]'
                    : 'bg-[#FAF8F4] border-[#F1DCE3]'
                }`}
              >
                <div>
                  <p className="text-xs text-[#C8215A] tracking-wide">{pkg.note}</p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C4E52]">{pkg.subtitle}</p>
                  <p className="mt-5 font-serif text-4xl text-[#4A2530] tabular-nums">
                    {pkg.price}
                  </p>
                  <ul className="mt-6 pt-5 border-t border-[#F1DCE3] space-y-2.5 text-sm text-[#4A2530]">
                    {pkg.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent(pkg.name)}`}
                  className={`mt-8 block text-center py-3 text-sm font-medium transition-colors ${
                    pkg.featured
                      ? 'bg-[#E62E6B] text-white hover:bg-[#D6245F]'
                      : 'bg-[#4A2530] text-white hover:bg-[#C8215A]'
                  }`}
                >
                  Enquire for Package
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Interactive Indicative Estimate Calculator */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-[#F1DCE3] p-7 sm:p-9 space-y-6">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Interactive Demo Tool</p>
              <h2 className="mt-2 font-serif text-3xl text-[#4A2530]">
                Estimate Your Booking Total
              </h2>
              <p className="mt-2 text-sm text-[#5C4E52]">
                Select a base service and optional add-ons to preview an indicative estimate in INR (no real booking or payment is processed).
              </p>
            </div>

            <div>
              <label htmlFor="est-service" className="block text-xs font-medium text-[#4A2530] mb-1.5">
                Primary Service
              </label>
              <select
                id="est-service"
                value={estServiceSlug}
                onChange={(e) => setEstServiceSlug(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] text-[#4A2530] outline-none focus:border-[#E62E6B]"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title} — From ₹{s.basePriceNumeric.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <label className="flex items-center gap-2.5 p-3 border border-[#F1DCE3] bg-[#FAF8F4] cursor-pointer">
                <input
                  type="checkbox"
                  checked={airbrushUpgrade}
                  disabled={estServiceSlug === 'airbrush-makeup'}
                  onChange={(e) => setAirbrushUpgrade(e.target.checked)}
                  className="accent-[#E62E6B]"
                />
                <span>Airbrush upgrade (+₹5,000)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 border border-[#F1DCE3] bg-[#FAF8F4] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTrial}
                  disabled={estServiceSlug === 'makeup-trial'}
                  onChange={(e) => setIncludeTrial(e.target.checked)}
                  className="accent-[#E62E6B]"
                />
                <span>Bridal trial (+₹7,500)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 border border-[#F1DCE3] bg-[#FAF8F4] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeGroom}
                  disabled={estServiceSlug === 'groom-makeup'}
                  onChange={(e) => setIncludeGroom(e.target.checked)}
                  className="accent-[#E62E6B]"
                />
                <span>Groom grooming (+₹6,500)</span>
              </label>
              <label className="flex items-center gap-2.5 p-3 border border-[#F1DCE3] bg-[#FAF8F4] cursor-pointer">
                <input
                  type="checkbox"
                  checked={earlyCall}
                  onChange={(e) => setEarlyCall(e.target.checked)}
                  className="accent-[#E62E6B]"
                />
                <span>Pre-5 AM call-time (+₹2,000)</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="est-family" className="block text-xs font-medium text-[#4A2530] mb-1.5">
                  Extra Family / Bridesmaid Looks (₹7,500 each)
                </label>
                <div className="flex items-center border border-[#F1DCE3] bg-[#FAF8F4] w-max">
                  <button
                    type="button"
                    onClick={() => setFamilyCount((c) => Math.max(0, c - 1))}
                    className="px-3.5 py-2 text-sm hover:bg-[#FBE9F0] cursor-pointer"
                    aria-label="Decrease family looks"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 text-sm tabular-nums">{familyCount}</span>
                  <button
                    type="button"
                    onClick={() => setFamilyCount((c) => Math.min(8, c + 1))}
                    className="px-3.5 py-2 text-sm hover:bg-[#FBE9F0] cursor-pointer"
                    aria-label="Increase family looks"
                  >
                    +
                  </button>
                </div>
              </div>
              <div>
                <label htmlFor="est-pleat" className="block text-xs font-medium text-[#4A2530] mb-1.5">
                  Saree Pre-Pleating (₹1,200 each)
                </label>
                <div className="flex items-center border border-[#F1DCE3] bg-[#FAF8F4] w-max">
                  <button
                    type="button"
                    onClick={() => setPrePleatCount((c) => Math.max(0, c - 1))}
                    className="px-3.5 py-2 text-sm hover:bg-[#FBE9F0] cursor-pointer"
                    aria-label="Decrease saree pre-pleating"
                  >
                    −
                  </button>
                  <span className="px-4 py-2 text-sm tabular-nums">{prePleatCount}</span>
                  <button
                    type="button"
                    onClick={() => setPrePleatCount((c) => Math.min(10, c + 1))}
                    className="px-3.5 py-2 text-sm hover:bg-[#FBE9F0] cursor-pointer"
                    aria-label="Increase saree pre-pleating"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FBE9F0] border border-[#F1DCE3] p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C8215A]">Indicative Estimate</p>
              <p className="mt-3 font-serif text-4xl sm:text-5xl text-[#4A2530] tabular-nums">
                ₹{estimateTotal.toLocaleString('en-IN')}
              </p>
              <p className="mt-2 text-xs text-[#5C4E52] leading-relaxed">
                Excludes outstation travel/lodging if outside Bengaluru. Final quote is confirmed during your consultation.
              </p>
              <p className="mt-4 pt-4 border-t border-[#F1DCE3] text-xs text-[#4A2530] leading-relaxed">
                {estimatorSummary}
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent(selectedServiceObj.shortTitle)}&look=${encodeURIComponent(estimatorSummary)}`}
                className="mt-6 block text-center py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors"
              >
                Send Estimate to Consult
              </Link>
            </div>

            <div className="bg-white border border-[#F1DCE3] p-6">
              <h3 className="font-serif text-xl text-[#4A2530] mb-4">Add-On Menu</h3>
              <ul className="divide-y divide-[#F1DCE3] text-sm">
                {SERVICE_ADDONS.map((a) => (
                  <li key={a.name} className="py-2.5 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-[#4A2530]">{a.name}</p>
                      <p className="text-xs text-[#5C4E52]">{a.detail}</p>
                    </div>
                    <span className="text-xs font-medium text-[#C8215A] whitespace-nowrap shrink-0 tabular-nums">
                      {a.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HD vs Airbrush Comparison Table */}
      <section className="bg-white border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="mb-10">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Technique Guide</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              HD vs. Airbrush Bridal Makeup
            </h2>
          </Reveal>
          <div className="overflow-x-auto border border-[#F1DCE3]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#FBE9F0] text-[#4A2530]">
                  <th className="py-4 px-5 font-serif text-base font-medium border-b border-[#F1DCE3]">
                    Aspect
                  </th>
                  <th className="py-4 px-5 font-serif text-base font-medium border-b border-[#F1DCE3]">
                    HD Makeup
                  </th>
                  <th className="py-4 px-5 font-serif text-base font-medium border-b border-[#F1DCE3]">
                    Airbrush Makeup
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1DCE3] bg-[#FAF8F4]">
                {HD_VS_AIRBRUSH.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-4 px-5 font-medium text-[#4A2530] align-top">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-[#5C4E52] align-top">{row.hd}</td>
                    <td className="py-4 px-5 text-[#5C4E52] align-top">{row.airbrush}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="max-w-[920px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <Reveal className="mb-8">
          <h2 className="font-serif text-3xl text-[#4A2530]">Booking &amp; Service FAQs</h2>
        </Reveal>
        <FaqAccordion items={serviceFaqs} />
      </section>
    </div>
  );
}
