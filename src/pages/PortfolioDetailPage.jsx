import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, ArrowRight, Check } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData.js';
import { useStudio } from '../context/StudioContext.jsx';
import SafeImage from '../components/SafeImage.jsx';
import YouTubePlaceholder from '../components/YouTubePlaceholder.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import { Reveal } from '../components/MotionPrimitives.jsx';

export default function PortfolioDetailPage() {
  const { slug } = useParams();
  const { savedLooks, toggleSavedLook, markLookViewed } = useStudio();

  const item = PORTFOLIO_ITEMS.find((p) => p.slug === slug);

  useEffect(() => {
    if (item) {
      markLookViewed(item.id);
    }
  }, [item, markLookViewed]);

  if (!item) {
    return (
      <section className="max-w-3xl mx-auto px-5 py-24 text-center">
        <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Portfolio Item Not Found</p>
        <h1 className="mt-3 font-serif text-4xl text-[#4A2530]">We couldn’t locate that look</h1>
        <p className="mt-4 text-sm text-[#5C4E52]">
          The portfolio link may have changed or been mistyped. Browse the full gallery to explore all available looks.
        </p>
        <Link
          to="/portfolio"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm bg-[#E62E6B] text-white hover:bg-[#D6245F]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </section>
    );
  }

  const isSaved = savedLooks.includes(item.id);
  const related = PORTFOLIO_ITEMS.filter((p) => p.id !== item.id && p.category === item.category)
    .concat(PORTFOLIO_ITEMS.filter((p) => p.id !== item.id && p.category !== item.category))
    .slice(0, 3);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-10 sm:py-14">
      <Link
        to="/portfolio"
        className="inline-flex items-center gap-1.5 text-sm text-[#5C4E52] hover:text-[#C8215A] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Portfolio
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden">
          <SafeImage
            src={item.image}
            alt={item.alt}
            fallbackTitle={item.monogramTitle || item.title}
            fallbackSubtitle={item.monogramSubtitle}
            loading="eager"
            className={`w-full ${item.aspect === 'aspect-[16/9]' ? 'aspect-[16/9]' : 'aspect-[3/4]'} object-cover ${item.imagePosition || 'object-top'}`}
          />
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs text-[#5C4E52] tracking-wide">
            {item.clientDemoLabel || item.categoryLabel} · {item.finish} · {item.year}
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#4A2530] leading-[1.1]">
            {item.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C4E52]">
            {item.summary}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4A2530]/90">
            {item.notes}
          </p>

          <dl className="mt-8 pt-6 border-t border-[#F1DCE3] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-sm">
            <div>
              <dt className="text-xs text-[#5C4E52]">Technique</dt>
              <dd className="mt-0.5 text-[#4A2530] font-medium">{item.technique}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C4E52]">Estimated Session</dt>
              <dd className="mt-0.5 text-[#4A2530] font-medium tabular-nums">{item.duration}</dd>
            </div>
            {item.skinType && (
              <div>
                <dt className="text-xs text-[#5C4E52]">Skin Type Focus</dt>
                <dd className="mt-0.5 text-[#4A2530]">{item.skinType}</dd>
              </div>
            )}
            {item.undertone && (
              <div>
                <dt className="text-xs text-[#5C4E52]">Undertone Match</dt>
                <dd className="mt-0.5 text-[#4A2530]">{item.undertone}</dd>
              </div>
            )}
            {item.outfitPalette && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#5C4E52]">Outfit &amp; Jewelry Palette</dt>
                <dd className="mt-0.5 text-[#4A2530]">{item.outfitPalette}</dd>
              </div>
            )}
            <div>
              <dt className="text-xs text-[#5C4E52]">Location / Setting</dt>
              <dd className="mt-0.5 text-[#4A2530]">{item.location}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#5C4E52]">Lighting Environment</dt>
              <dd className="mt-0.5 text-[#4A2530]">{item.lighting}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#5C4E52]">Hair Styling</dt>
              <dd className="mt-0.5 text-[#4A2530]">{item.hair}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#5C4E52]">Skin Prep Approach</dt>
              <dd className="mt-0.5 text-[#4A2530]">{item.skinPrep}</dd>
            </div>
          </dl>

          {item.productsList && item.productsList.length > 0 && (
            <div className="mt-7 pt-6 border-t border-[#F1DCE3]">
              <h2 className="font-serif text-xl text-[#4A2530] mb-3">
                Demo Product &amp; Finish Stack
              </h2>
              <ul className="space-y-2 text-sm text-[#4A2530]">
                {item.productsList.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              {item.beforeAfterNotes && (
                <p className="mt-4 text-xs leading-relaxed text-[#5C4E52]">
                  {item.beforeAfterNotes}
                </p>
              )}
            </div>
          )}

          <div className="mt-6 text-xs text-[#5C4E52]">
            Focus areas: {item.tags.join(' · ')}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => toggleSavedLook(item.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 text-sm border transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
                  : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'Saved to Moodboard' : 'Save to Moodboard'}
            </button>
            <Link
              to={`/contact?service=${encodeURIComponent(item.technique)}&look=${encodeURIComponent(item.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors"
            >
              Request This Look
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 pt-8 border-t border-[#F1DCE3]">
            <h2 className="font-serif text-xl text-[#4A2530] mb-4">
              Behind-the-Scenes Process Reel
            </h2>
            <YouTubePlaceholder
              title={`${item.title} — Process Reel`}
              subtitle="16:9 Studio walkthrough preview"
              aspect="aspect-video"
              thumbnail={item.image}
            />
          </div>
        </div>
      </div>

      <Reveal className="mt-20 pt-12 border-t border-[#F1DCE3]">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-serif text-3xl text-[#4A2530]">More Portfolio Looks</h2>
          <Link to="/portfolio" className="text-sm text-[#C8215A] hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((r) => (
            <PortfolioCard key={r.id} item={r} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}
