import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../data/portfolioData.js';
import { SERVICES, ACADEMY_COURSES, FAQS } from '../data/servicesData.js';
import { BLOG_POSTS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const { searchHistory, addSearchTerm, clearSearchHistory } = useStudio();

  useEffect(() => {
    const q = searchParams.get('q');
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const handleSearchChange = (value) => {
    setQuery(value);
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set('q', value);
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addSearchTerm(query);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { looks: [], services: [], posts: [], courses: [], faqs: [] };

    return {
      looks: PORTFOLIO_ITEMS.filter((i) =>
        `${i.title} ${i.summary} ${i.categoryLabel} ${i.finish} ${i.technique} ${i.tags.join(' ')}`.toLowerCase().includes(q)
      ),
      services: SERVICES.filter((s) =>
        `${s.title} ${s.summary} ${s.category} ${s.idealFor}`.toLowerCase().includes(q)
      ),
      posts: BLOG_POSTS.filter((p) =>
        `${p.title} ${p.excerpt} ${p.category} ${p.keywords.join(' ')}`.toLowerCase().includes(q)
      ),
      courses: ACADEMY_COURSES.filter((c) =>
        `${c.title} ${c.summary} ${c.level}`.toLowerCase().includes(q)
      ),
      faqs: FAQS.filter((f) => `${f.q} ${f.a} ${f.category}`.toLowerCase().includes(q)),
    };
  }, [query]);

  const totalCount =
    results.looks.length +
    results.services.length +
    results.posts.length +
    results.courses.length +
    results.faqs.length;

  return (
    <div className="max-w-[1000px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Global Search</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#4A2530]">
        Search Portfolio, Services &amp; Guides
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 relative">
        <Search className="w-5 h-5 text-[#5C4E52] absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Try “airbrush”, “kanjeevaram”, “self-grooming”, or “engagement”..."
          aria-label="Global site search"
          className="w-full pl-12 pr-12 py-4 text-base bg-white border border-[#F1DCE3] text-[#4A2530] focus:border-[#E62E6B] outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => handleSearchChange('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#5C4E52] hover:text-[#4A2530] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </form>

      {searchHistory.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5C4E52]">
          <span>Recent searches:</span>
          {searchHistory.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => handleSearchChange(term)}
              className="text-[#4A2530] underline decoration-[#F1DCE3] hover:text-[#C8215A] cursor-pointer"
            >
              {term}
            </button>
          ))}
          <button
            type="button"
            onClick={clearSearchHistory}
            className="text-[#C8215A] hover:underline cursor-pointer"
          >
            Clear
          </button>
        </div>
      )}

      {!query.trim() ? (
        <div className="mt-10 p-8 bg-white border border-[#F1DCE3]">
          <p className="text-sm text-[#5C4E52]">
            Start typing above to filter across {PORTFOLIO_ITEMS.length} portfolio looks, {SERVICES.length} services, {ACADEMY_COURSES.length} academy courses, {BLOG_POSTS.length} journal guides, and {FAQS.length} FAQs.
          </p>
        </div>
      ) : totalCount === 0 ? (
        <div className="mt-10 p-10 bg-white border border-[#F1DCE3] text-center">
          <h2 className="font-serif text-2xl text-[#4A2530]">No matches for “{query}”</h2>
          <p className="mt-2 text-sm text-[#5C4E52]">
            Try broader terms like “bridal”, “HD”, “party”, “editorial”, or “course”.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          <p className="text-xs text-[#5C4E52] tabular-nums">
            Found {totalCount} matching results across the site
          </p>

          {results.looks.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-[#4A2530] mb-4">Portfolio Looks</h2>
              <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
                {results.looks.map((item) => (
                  <Link
                    key={item.id}
                    to={`/portfolio/${item.slug}`}
                    className="flex items-center justify-between gap-4 p-5 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#5C4E52]">{item.categoryLabel} · {item.finish}</p>
                      <p className="font-serif text-xl text-[#4A2530]">{item.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8215A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.services.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-[#4A2530] mb-4">Services</h2>
              <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
                {results.services.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="flex items-center justify-between gap-4 p-5 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#5C4E52]">{s.category} · From {s.startingPrice}</p>
                      <p className="font-serif text-xl text-[#4A2530]">{s.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8215A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.posts.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-[#4A2530] mb-4">Beauty Journal Guides</h2>
              <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
                {results.posts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/blog/${p.slug}`}
                    className="flex items-center justify-between gap-4 p-5 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#5C4E52]">{p.category} · {p.readTime}</p>
                      <p className="font-serif text-xl text-[#4A2530]">{p.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8215A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.courses.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-[#4A2530] mb-4">Academy Courses</h2>
              <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
                {results.courses.map((c) => (
                  <Link
                    key={c.id}
                    to="/academy"
                    className="flex items-center justify-between gap-4 p-5 hover:bg-[#FAF8F4] transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[#5C4E52]">{c.level} · {c.duration}</p>
                      <p className="font-serif text-xl text-[#4A2530]">{c.title}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C8215A] shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.faqs.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl text-[#4A2530] mb-4">Matching FAQs</h2>
              <div className="divide-y divide-[#F1DCE3] border-y border-[#F1DCE3] bg-white">
                {results.faqs.map((f) => (
                  <div key={f.q} className="p-5">
                    <p className="font-serif text-lg text-[#4A2530]">{f.q}</p>
                    <p className="mt-1.5 text-sm text-[#5C4E52] leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
