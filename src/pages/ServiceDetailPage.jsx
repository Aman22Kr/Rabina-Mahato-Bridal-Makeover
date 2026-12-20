import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/servicesData.js';
import { PORTFOLIO_ITEMS } from '../data/portfolioData.js';
import SafeImage from '../components/SafeImage.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import { Reveal } from '../components/MotionPrimitives.jsx';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="max-w-3xl mx-auto px-5 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#4A2530]">Service Not Found</h1>
        <p className="mt-3 text-sm text-[#5C4E52]">
          Explore all available makeup services and trial options.
        </p>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm bg-[#E62E6B] text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>
      </section>
    );
  }

  const relatedLooks = PORTFOLIO_ITEMS.filter((p) => p.category === service.relatedCategory).slice(0, 3);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-10 sm:py-14">
      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-sm text-[#5C4E52] hover:text-[#C8215A] mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        All Services
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden min-h-[340px]">
          <SafeImage
            src={service.image}
            alt={service.title}
            loading="eager"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs text-[#5C4E52] tracking-wide">
            {service.category} · {service.duration} · Starting at{' '}
            <span className="text-[#C8215A] font-medium tabular-nums">{service.startingPrice}</span>
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-[#4A2530] leading-[1.1]">
            {service.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5C4E52]">
            {service.description}
          </p>
          <p className="mt-4 text-sm text-[#4A2530]">
            <span className="font-medium">Ideal for:</span> {service.idealFor}
          </p>

          <div className="mt-7 pt-6 border-t border-[#F1DCE3]">
            <h2 className="font-serif text-xl text-[#4A2530] mb-4">What’s Included</h2>
            <ul className="space-y-2.5 text-sm text-[#4A2530]">
              {service.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors"
            >
              Enquire for {service.shortTitle}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={`/portfolio?category=${encodeURIComponent(service.relatedCategory)}`}
              className="px-6 py-3 text-sm border border-[#4A2530]/30 text-[#4A2530] hover:border-[#4A2530] transition-colors"
            >
              See Matching Looks
            </Link>
          </div>
        </div>
      </div>

      {/* Session Timeline & Client Prep Checklist */}
      {(service.timeline || service.prepChecklist) && (
        <Reveal className="mt-16 pt-12 border-t border-[#F1DCE3] grid grid-cols-1 lg:grid-cols-12 gap-10">
          {service.timeline && (
            <div className="lg:col-span-7 bg-white border border-[#F1DCE3] p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C8215A]">Session Flow</p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530] mb-6">
                Typical Appointment Timeline
              </h2>
              <ol className="divide-y divide-[#F1DCE3]">
                {service.timeline.map((t) => (
                  <li key={t.step} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 text-sm">
                    <span className="text-xs font-medium text-[#C8215A] tabular-nums whitespace-nowrap shrink-0">
                      {t.step}
                    </span>
                    <span className="text-[#4A2530]">{t.label}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {service.prepChecklist && (
            <div className="lg:col-span-5 bg-[#FAF8F4] border border-[#F1DCE3] p-7 sm:p-8">
              <p className="text-xs uppercase tracking-[0.16em] text-[#C8215A]">Before You Arrive</p>
              <h2 className="mt-2 font-serif text-2xl text-[#4A2530] mb-5">
                Quick Prep Checklist
              </h2>
              <ul className="space-y-3 text-sm text-[#4A2530]">
                {service.prepChecklist.map((p) => (
                  <li key={p} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 pt-4 border-t border-[#F1DCE3] text-xs text-[#5C4E52]">
                Timelines and prep notes are illustrative guides customized to your skin type and ceremony schedule.
              </p>
            </div>
          )}
        </Reveal>
      )}

      {relatedLooks.length > 0 && (
        <Reveal className="mt-20 pt-12 border-t border-[#F1DCE3]">
          <h2 className="font-serif text-3xl text-[#4A2530] mb-8">Related Portfolio Frames</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedLooks.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="mt-16 pt-12 border-t border-[#F1DCE3]">
        <h2 className="font-serif text-2xl text-[#4A2530] mb-6">Explore Other Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherServices.map((o) => (
            <Link
              key={o.slug}
              to={`/services/${o.slug}`}
              className="bg-white border border-[#F1DCE3] p-6 hover:border-[#E62E6B] transition-colors"
            >
              <p className="text-xs text-[#5C4E52]">
                {o.category} · From <span className="tabular-nums">{o.startingPrice}</span>
              </p>
              <p className="mt-2 font-serif text-xl text-[#4A2530]">{o.title}</p>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
