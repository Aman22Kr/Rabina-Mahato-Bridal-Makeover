import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, Check, Copy } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { savedArticles, toggleSavedArticle } = useStudio();
  const [copied, setCopied] = useState(false);

  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#4A2530]">Article Not Found</h1>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm bg-[#E62E6B] text-white">
          <ArrowLeft className="w-4 h-4" />
          Back to Beauty Journal
        </Link>
      </section>
    );
  }

  const isSaved = savedArticles.includes(post.slug);
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="max-w-[900px] mx-auto px-5 sm:px-6 md:px-10 py-10 sm:py-16">
      <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-[#5C4E52] hover:text-[#C8215A] mb-8">
        <ArrowLeft className="w-4 h-4" />
        Back to Beauty Journal
      </Link>

      <p className="text-xs text-[#5C4E52] tracking-wide">
        {post.category} · {post.date} · {post.readTime}
      </p>
      <h1 className="mt-3 font-serif text-3xl sm:text-5xl text-[#4A2530] leading-[1.12]">
        {post.title}
      </h1>
      <p className="mt-5 text-lg text-[#5C4E52] leading-relaxed">
        {post.excerpt}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => toggleSavedArticle(post.slug)}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs border transition-colors cursor-pointer ${
            isSaved
              ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A]'
              : 'bg-white border-[#F1DCE3] text-[#4A2530]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
          {isSaved ? 'Bookmarked' : 'Bookmark Guide'}
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs bg-white border border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530] cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#C8215A]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Link Copied' : 'Copy Link'}
        </button>
      </div>

      <div className="mt-8 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden">
        <SafeImage
          src={post.image}
          alt={post.title}
          loading="eager"
          className="w-full aspect-[16/9] object-cover object-top"
        />
      </div>

      <div className="mt-10 space-y-9">
        {post.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-serif text-2xl text-[#4A2530]">{sec.heading}</h2>
            <p className="mt-3 text-[16px] leading-[1.75] text-[#5C4E52]">{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="mt-12 p-7 bg-[#FBE9F0] border border-[#F1DCE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl text-[#4A2530]">Planning an upcoming celebration?</h3>
          <p className="mt-1 text-sm text-[#5C4E52]">
            Share your event date and outfit palette for a calm consultation.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-5 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] whitespace-nowrap shrink-0"
        >
          Book a Consult
        </Link>
      </div>

      <div className="mt-14 pt-10 border-t border-[#F1DCE3]">
        <h2 className="font-serif text-2xl text-[#4A2530] mb-6">Continue Reading</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {related.map((r) => (
            <Link key={r.slug} to={`/blog/${r.slug}`} className="bg-white border border-[#F1DCE3] p-5 hover:border-[#E62E6B] transition-colors">
              <p className="text-xs text-[#5C4E52]">{r.category} · {r.readTime}</p>
              <p className="mt-1.5 font-serif text-xl text-[#4A2530] leading-snug">{r.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </article>
  );
}
