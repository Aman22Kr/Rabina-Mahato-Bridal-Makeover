import { useState } from 'react';
import { Star } from 'lucide-react';
import { SAMPLE_TESTIMONIALS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';
import { StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function TestimonialsPage() {
  const { demoReviews, addDemoReview } = useStudio();
  const [filter, setFilter] = useState('All');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Bridal');
  const [location, setLocation] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const allReviews = [...demoReviews, ...SAMPLE_TESTIMONIALS];
  const categories = ['All', 'Bridal', 'Engagement', 'Party', 'Editorial', 'Academy'];
  const visible = filter === 'All' ? allReviews : allReviews.filter((r) => r.category === filter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || quote.trim().length < 15) {
      setError('Please enter your name and at least 15 characters describing your experience.');
      return;
    }
    setError('');
    addDemoReview({
      name: name.trim(),
      role: `${category} Client (Demo entry)`,
      category,
      location: location.trim() || 'Bengaluru',
      rating: 5,
      quote: quote.trim(),
    });
    setName('');
    setLocation('');
    setQuote('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <div className="border-b border-[#F1DCE3] pb-10">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Client Stories</p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.8rem)] leading-[1.08] text-[#4A2530]">
          Testimonials From Brides &amp; Students
        </h1>
        <p className="mt-4 text-sm text-[#5C4E52] max-w-[65ch] leading-relaxed">
          Sample testimonials demonstrating the review layout. Any review you submit below is saved locally in your browser localStorage for demo purposes only.
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[#4A2530] border-[#4A2530] text-white'
                  : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <StaggerGroup className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((rev) => (
          <StaggerItem key={rev.id} className="bg-white border border-[#F1DCE3] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-[#C8215A] mb-4">
                <div className="flex items-center gap-0.5" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-[#5C4E52]">{rev.category}</span>
              </div>
              <p className="font-serif text-lg leading-relaxed text-[#4A2530]">
                “{rev.quote}”
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#F1DCE3] flex items-center gap-3.5">
              {rev.image ? (
                <SafeImage
                  src={rev.image}
                  alt={rev.name}
                  className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-[#F1DCE3]"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-full bg-[#FBE9F0] border border-[#F1DCE3] flex items-center justify-center font-serif text-base text-[#C8215A] shrink-0"
                >
                  {rev.name.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#4A2530]">{rev.name}</p>
                <p className="text-xs text-[#5C4E52] mt-0.5 truncate">
                  {rev.role} · {rev.location} · {rev.date}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* Demo Review Submission Form */}
      <section className="mt-16 max-w-2xl bg-[#FAF8F4] border border-[#F1DCE3] p-7 sm:p-9">
        <h2 className="font-serif text-2xl sm:text-3xl text-[#4A2530]">Share a Demo Review</h2>
        <p className="mt-2 text-xs text-[#5C4E52]">
          Stored strictly in your browser localStorage — never published to a remote server.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rev-name" className="block text-xs text-[#4A2530] mb-1.5">
                Your Name *
              </label>
              <input
                id="rev-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                placeholder="e.g. Divya Menon"
              />
            </div>
            <div>
              <label htmlFor="rev-cat" className="block text-xs text-[#4A2530] mb-1.5">
                Occasion
              </label>
              <select
                id="rev-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
              >
                <option>Bridal</option>
                <option>Engagement</option>
                <option>Party</option>
                <option>Editorial</option>
                <option>Academy</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="rev-loc" className="block text-xs text-[#4A2530] mb-1.5">
              Area / City
            </label>
            <input
              id="rev-loc"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
              placeholder="e.g. HSR Layout, Bengaluru"
            />
          </div>

          <div>
            <label htmlFor="rev-quote" className="block text-xs text-[#4A2530] mb-1.5">
              Your Experience *
            </label>
            <textarea
              id="rev-quote"
              rows={4}
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
              placeholder="Share what you loved about the look, prep, or workshop..."
            />
          </div>

          {error && <p className="text-xs text-[#C8215A]" role="alert">{error}</p>}
          {submitted && (
            <p className="text-xs text-[#4A2530] bg-[#FBE9F0] border border-[#E62E6B]/30 px-3.5 py-2" role="status">
              Demo review added locally in your browser.
            </p>
          )}

          <button
            type="submit"
            className="px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors cursor-pointer"
          >
            Save Demo Review
          </button>
        </form>
      </section>
    </div>
  );
}
