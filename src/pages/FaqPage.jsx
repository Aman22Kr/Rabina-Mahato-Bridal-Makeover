import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FAQS } from '../data/servicesData.js';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { ASSETS } from '../data/assets.js';
import SafeImage from '../components/SafeImage.jsx';

export default function FaqPage() {
  const categories = ['All', ...Array.from(new Set(FAQS.map((f) => f.category)))];
  const [active, setActive] = useState('All');

  const items = active === 'All' ? FAQS : FAQS.filter((f) => f.category === active);

  return (
    <div className="max-w-[960px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Help &amp; Guidance</p>
      <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#4A2530]">
        Frequently Asked Questions
      </h1>
      <p className="mt-4 text-base text-[#5C4E52] leading-relaxed">
        Clear answers about portfolio looks, HD vs. airbrush finishes, bridal trials, hygiene, travel, and academy batches.
      </p>

      <div className="mt-8 mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
              active === cat
                ? 'bg-[#4A2530] border-[#4A2530] text-white'
                : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mb-8 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden h-56 sm:h-64">
        <SafeImage
          src={ASSETS.skinPrepFlatlay}
          alt="Skincare preparation essentials, rosewater mist, sponges, and fresh jasmine flatlay"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <FaqAccordion items={items} />

      <div className="mt-14 p-8 bg-[#FBE9F0] border border-[#F1DCE3] text-center">
        <h2 className="font-serif text-2xl text-[#4A2530]">Still have a question?</h2>
        <p className="mt-2 text-sm text-[#5C4E52]">
          Send your wedding date or course question through our enquiry form.
        </p>
        <Link
          to="/contact"
          className="mt-5 inline-block px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F]"
        >
          Contact Studio
        </Link>
      </div>
    </div>
  );
}
