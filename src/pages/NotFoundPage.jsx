import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="max-w-2xl mx-auto px-5 sm:px-6 py-24 text-center">
      <p className="text-xs tracking-[0.2em] uppercase text-[#C8215A]">404 · Page Not Found</p>
      <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#4A2530]">
        This page could not be found
      </h1>
      <p className="mt-4 text-base text-[#5C4E52] leading-relaxed">
        The link you opened does not match any page in Rabina Mahato’s portfolio. Return to the homepage or search our looks and guides.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <Link
          to="/portfolio"
          className="px-6 py-3 text-sm border border-[#4A2530] text-[#4A2530] hover:bg-[#FBE9F0]"
        >
          View Portfolio
        </Link>
        <Link
          to="/search"
          className="inline-flex items-center gap-1.5 px-5 py-3 text-sm text-[#C8215A] hover:underline"
        >
          <Search className="w-4 h-4" />
          Search Site
        </Link>
      </div>
    </section>
  );
}
