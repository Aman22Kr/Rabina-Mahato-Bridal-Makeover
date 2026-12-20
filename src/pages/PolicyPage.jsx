import { useParams, Link } from 'react-router-dom';
import { POLICIES_CONTENT } from '../data/blogData.js';
import { POLICIES_NAV } from '../data/siteConfig.js';
import { useStudio } from '../context/StudioContext.jsx';

export default function PolicyPage() {
  const { slug } = useParams();
  const { setCookieModalOpen, clearAllLocalData } = useStudio();
  const policy = POLICIES_CONTENT[slug];

  if (!policy) {
    return (
      <section className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#4A2530]">Policy Not Found</h1>
        <Link to="/policies/privacy" className="mt-6 inline-block px-6 py-3 text-sm bg-[#E62E6B] text-white">
          View Privacy Policy
        </Link>
      </section>
    );
  }

  return (
    <div className="max-w-[1160px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <aside className="lg:col-span-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#C8215A] mb-4">Policies</p>
          <nav className="flex lg:flex-col flex-wrap gap-2">
            {POLICIES_NAV.map((item) => (
              <Link
                key={item.slug}
                to={`/policies/${item.slug}`}
                className={`py-2 px-3 text-sm border transition-colors ${
                  item.slug === slug
                    ? 'bg-[#FBE9F0] border-[#E62E6B] text-[#C8215A] font-medium'
                    : 'bg-white border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530]'
                }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </aside>

        <article className="lg:col-span-9 bg-white border border-[#F1DCE3] p-7 sm:p-10">
          <p className="text-xs text-[#5C4E52]">Last updated: {policy.updated}</p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">{policy.title}</h1>
          <div className="mt-8 space-y-7">
            {policy.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif text-xl text-[#4A2530]">{s.heading}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5C4E52]">{s.body}</p>
              </section>
            ))}
          </div>

          {slug === 'cookies' && (
            <div className="mt-8 pt-6 border-t border-[#F1DCE3] flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setCookieModalOpen(true)}
                className="px-5 py-2.5 text-sm bg-[#E62E6B] text-white cursor-pointer"
              >
                Open Storage Preferences
              </button>
              <button
                type="button"
                onClick={clearAllLocalData}
                className="px-5 py-2.5 text-sm border border-[#4A2530] text-[#4A2530] hover:bg-[#FBE9F0] cursor-pointer"
              >
                Clear Browser Local Data
              </button>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
