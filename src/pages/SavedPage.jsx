import { Link } from 'react-router-dom';
import { Trash2, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData.js';
import { BLOG_POSTS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';

export default function SavedPage() {
  const {
    savedLooks,
    savedArticles,
    recentlyViewed,
    toggleSavedArticle,
    clearAllLocalData,
  } = useStudio();

  const looks = PORTFOLIO_ITEMS.filter((p) => savedLooks.includes(p.id));
  const articles = BLOG_POSTS.filter((p) => savedArticles.includes(p.slug));
  const recent = recentlyViewed
    .map((id) => PORTFOLIO_ITEMS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <div className="border-b border-[#F1DCE3] pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Personal Moodboard</p>
          <h1 className="mt-2 font-serif text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.08] text-[#4A2530]">
            Saved Looks &amp; Bookmarks
          </h1>
          <p className="mt-3 text-sm text-[#5C4E52] max-w-[58ch]">
            Everything saved here persists in your browser localStorage on this device and does not require an account.
          </p>
        </div>
        {(looks.length > 0 || articles.length > 0 || recent.length > 0) && (
          <button
            type="button"
            onClick={clearAllLocalData}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs text-[#C8215A] border border-[#F1DCE3] bg-white hover:bg-[#FBE9F0] cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear All Saved Data
          </button>
        )}
      </div>

      {/* Saved Portfolio Looks */}
      <section className="mt-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#4A2530]">
            Saved Portfolio Looks ({looks.length})
          </h2>
          {looks.length > 0 && (
            <Link to="/contact" className="text-sm font-medium text-[#C8215A] hover:underline">
              Share with consult →
            </Link>
          )}
        </div>
        {looks.length === 0 ? (
          <div className="p-10 bg-white border border-[#F1DCE3] text-center">
            <p className="font-serif text-xl text-[#4A2530]">No saved looks yet</p>
            <p className="mt-2 text-sm text-[#5C4E52]">
              Tap the bookmark icon on any look in the portfolio to collect inspiration for your booking.
            </p>
            <Link
              to="/portfolio"
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm bg-[#E62E6B] text-white"
            >
              Browse Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {looks.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Saved Journal Articles */}
      <section className="mt-16 pt-12 border-t border-[#F1DCE3]">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#4A2530] mb-6">
          Bookmarked Journal Guides ({articles.length})
        </h2>
        {articles.length === 0 ? (
          <p className="text-sm text-[#5C4E52]">
            No bookmarked guides yet. Visit the{' '}
            <Link to="/blog" className="text-[#C8215A] underline">Beauty Journal</Link> to save reading notes.
          </p>
        ) : (
          <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
            {articles.map((post) => (
              <div key={post.slug} className="p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#5C4E52]">{post.category} · {post.readTime}</p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="font-serif text-xl text-[#4A2530] hover:text-[#C8215A]"
                  >
                    {post.title}
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSavedArticle(post.slug)}
                  className="text-xs text-[#C8215A] hover:underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recently Viewed */}
      {recent.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#F1DCE3]">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#4A2530] mb-6">
            Recently Viewed Looks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recent.slice(0, 4).map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
