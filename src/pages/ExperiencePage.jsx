import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, REEL_PLACEHOLDERS } from '../data/portfolioData.js';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage.js';
import { useStudio } from '../context/StudioContext.jsx';
import SafeImage from '../components/SafeImage.jsx';
import YouTubePlaceholder from '../components/YouTubePlaceholder.jsx';

const DEFAULT_PREFS = {
  occasion: 'bridal',
  finish: 'luminous',
  lighting: 'daylight',
  intensity: 'soft-glam',
};

export default function ExperiencePage() {
  const [prefs, setPrefs] = useState(() => readStorage(STORAGE_KEYS.lookLab, DEFAULT_PREFS));
  const { savedLooks, toggleSavedLook } = useStudio();

  useEffect(() => {
    writeStorage(STORAGE_KEYS.lookLab, prefs);
  }, [prefs]);

  const recommendation = useMemo(() => {
    const technique =
      prefs.finish === 'matte' || prefs.lighting === 'humid'
        ? 'Airbrush Makeup'
        : 'HD Luminous Makeup';

    const eyeNote =
      prefs.intensity === 'bold'
        ? 'Defined smoky bronze or jewel-toned liner tailored to your garment border.'
        : prefs.intensity === 'natural'
        ? 'Soft neutral wash with feathered tightline and natural flutter lashes.'
        : 'Champagne or peach-gold lid depth with softly smoked outer corners.';

    const lipNote =
      prefs.lighting === 'daylight'
        ? 'Rosewood, muted mauve, or soft berry cream satin.'
        : 'Warm coral-rose, terracotta, or deep velvet berry balanced for evening flash.';

    const matched = PORTFOLIO_ITEMS.filter((p) => {
      if (prefs.occasion === 'bridal') return p.category === 'bridal';
      if (prefs.occasion === 'engagement') return p.category === 'engagement';
      if (prefs.occasion === 'party') return p.category === 'party';
      return p.category === 'editorial';
    });

    const primaryLook = matched[0] || PORTFOLIO_ITEMS[0];
    return { technique, eyeNote, lipNote, primaryLook };
  }, [prefs]);

  const isSaved = savedLooks.includes(recommendation.primaryLook.id);

  return (
    <div>
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-12 pb-12 border-b border-[#F1DCE3]">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Look Lab &amp; Experience</p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.08] text-[#4A2530] max-w-3xl">
          Interactive Bridal Look Planner
        </h1>
        <p className="mt-4 text-base text-[#5C4E52] leading-relaxed max-w-[60ch]">
          Select your event, lighting, preferred skin finish, and eye intensity to build a starting recommendation saved automatically in your browser localStorage.
        </p>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Controls */}
          <div className="lg:col-span-5 bg-white border border-[#F1DCE3] p-7 sm:p-8 space-y-7">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C4E52] mb-3">
                01. Occasion
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'bridal', label: 'Bridal Ceremony' },
                  { id: 'engagement', label: 'Engagement' },
                  { id: 'party', label: 'Party / Reception' },
                  { id: 'editorial', label: 'Editorial Shoot' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, occasion: opt.id }))}
                    className={`py-2.5 px-3 text-sm border transition-colors cursor-pointer ${
                      prefs.occasion === opt.id
                        ? 'bg-[#4A2530] border-[#4A2530] text-white'
                        : 'bg-[#FAF8F4] border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C4E52] mb-3">
                02. Skin Finish
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'luminous', label: 'Luminous Dewy' },
                  { id: 'matte', label: 'Humidity-Proof Matte' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, finish: opt.id }))}
                    className={`py-2.5 px-3 text-sm border transition-colors cursor-pointer ${
                      prefs.finish === opt.id
                        ? 'bg-[#4A2530] border-[#4A2530] text-white'
                        : 'bg-[#FAF8F4] border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C4E52] mb-3">
                03. Primary Lighting
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'daylight', label: 'Daylight' },
                  { id: 'evening', label: 'Evening' },
                  { id: 'humid', label: 'Outdoor Humid' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, lighting: opt.id }))}
                    className={`py-2.5 px-2 text-xs sm:text-sm border transition-colors cursor-pointer ${
                      prefs.lighting === opt.id
                        ? 'bg-[#4A2530] border-[#4A2530] text-white'
                        : 'bg-[#FAF8F4] border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5C4E52] mb-3">
                04. Eye Intensity
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'natural', label: 'Minimal' },
                  { id: 'soft-glam', label: 'Soft Glam' },
                  { id: 'bold', label: 'Statement' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPrefs((p) => ({ ...p, intensity: opt.id }))}
                    className={`py-2.5 px-2 text-xs sm:text-sm border transition-colors cursor-pointer ${
                      prefs.intensity === opt.id
                        ? 'bg-[#4A2530] border-[#4A2530] text-white'
                        : 'bg-[#FAF8F4] border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Recommendation Panel */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#F1DCE3] grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            <div className="md:col-span-5 bg-[#FBE9F0] min-h-[280px]">
              <SafeImage
                src={recommendation.primaryLook.image}
                alt={recommendation.primaryLook.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="md:col-span-7 p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#C8215A]">
                  Suggested Direction
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530]">
                  {recommendation.technique}
                </h2>
                <p className="mt-2 text-sm text-[#5C4E52]">
                  Closest portfolio reference:{' '}
                  <Link
                    to={`/portfolio/${recommendation.primaryLook.slug}`}
                    className="text-[#4A2530] underline hover:text-[#C8215A]"
                  >
                    {recommendation.primaryLook.title}
                  </Link>
                </p>

                <dl className="mt-6 pt-5 border-t border-[#F1DCE3] space-y-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Eye Styling Suggestion</dt>
                    <dd className="mt-0.5 text-[#4A2530] leading-relaxed">{recommendation.eyeNote}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Lip Color Direction</dt>
                    <dd className="mt-0.5 text-[#4A2530] leading-relaxed">{recommendation.lipNote}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5C4E52]">Browser Persistence</dt>
                    <dd className="mt-0.5 text-[#5C4E52] text-xs">
                      Your selections stay saved in localStorage on this device.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-[#F1DCE3]">
                <button
                  type="button"
                  onClick={() => toggleSavedLook(recommendation.primaryLook.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm border transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
                      : 'bg-white border-[#F1DCE3] text-[#4A2530]'
                  }`}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  {isSaved ? 'Saved' : 'Save Reference'}
                </button>
                <Link
                  to={`/contact?service=${encodeURIComponent(recommendation.technique)}&look=${encodeURIComponent(recommendation.primaryLook.title)}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F]"
                >
                  Send to Consult
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-t border-[#F1DCE3] py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <h2 className="font-serif text-3xl text-[#4A2530] mb-8">Behind-the-Scenes Reels</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
            {REEL_PLACEHOLDERS.map((r) => (
              <YouTubePlaceholder
                key={r.id}
                title={r.title}
                subtitle={r.subtitle}
                aspect={r.aspect}
                note={r.note}
                thumbnail={r.thumbnail}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
