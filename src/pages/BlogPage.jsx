import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bookmark, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';
import { StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function BlogPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const { savedArticles, toggleSavedArticle } = useStudio();

  const categories = ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (!q) return true;
      return `${p.title} ${p.excerpt} ${p.category} ${p.keywords.join(' ')}`.toLowerCase().includes(q);
    });
  }, [category, query]);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <div className="border-b border-[#F1DCE3] pb-10">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Beauty Journal</p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.8rem)] leading-[1.08] text-[#4A2530]">
          Guides on Bridal Prep, Finish &amp; Artistry
        </h1>
        <p className="mt-4 text-base text-[#5C4E52] max-w-[60ch] leading-relaxed">
          Practical notes written to help brides, families, and aspiring makeup students plan calmly without guesswork.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === cat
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
              placeholder="Search guides..."
              aria-label="Search beauty journal articles"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#F1DCE3] text-[#4A2530] focus:border-[#E62E6B] outline-none"
            />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 p-12 bg-white border border-[#F1DCE3] text-center">
          <p className="font-serif text-2xl text-[#4A2530]">No guides match that search</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-4 px-5 py-2.5 text-sm bg-[#E62E6B] text-white cursor-pointer"
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <StaggerGroup className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post) => {
            const isSaved = savedArticles.includes(post.slug);
            return (
              <StaggerItem key={post.slug} className="bg-white border border-[#F1DCE3] flex flex-col overflow-hidden group">
                <Link to={`/blog/${post.slug}`} className="aspect-[4/3] overflow-hidden bg-[#FBE9F0] block">
                  <SafeImage
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-[#5C4E52]">
                        {post.category} · {post.readTime}
                      </p>
                      <button
                        type="button"
                        onClick={() => toggleSavedArticle(post.slug)}
                        aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
                        className={`p-1.5 cursor-pointer ${isSaved ? 'text-[#C8215A]' : 'text-[#5C4E52] hover:text-[#4A2530]'}`}
                      >
                        <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <h2 className="mt-2 font-serif text-xl sm:text-2xl text-[#4A2530] leading-snug group-hover:text-[#C8215A] transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-2.5 text-sm text-[#5C4E52] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1DCE3] flex items-center justify-between text-xs text-[#5C4E52]">
                    <span>{post.date}</span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1 text-[#C8215A] font-medium hover:underline"
                    >
                      Read guide
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      )}
    </div>
  );
}
