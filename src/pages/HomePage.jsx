import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Search, Bookmark } from 'lucide-react';
import { ASSETS } from '../data/assets.js';
import { PORTFOLIO_ITEMS, REEL_PLACEHOLDERS } from '../data/portfolioData.js';
import { SERVICES, FAQS } from '../data/servicesData.js';
import { SAMPLE_TESTIMONIALS } from '../data/blogData.js';
import { useStudio } from '../context/StudioContext.jsx';
import { Reveal, StaggerGroup, StaggerItem, MarqueeDivider, EDITORIAL_EASE } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';
import PortfolioCard from '../components/PortfolioCard.jsx';
import LightboxModal from '../components/LightboxModal.jsx';
import YouTubePlaceholder from '../components/YouTubePlaceholder.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';

export default function HomePage() {
  const { savedLooks } = useStudio();
  const [lightboxItem, setLightboxItem] = useState(null);
  const featuredLooks = PORTFOLIO_ITEMS.filter((i) => i.featured).slice(0, 6);
  const featuredIndex = lightboxItem ? featuredLooks.findIndex((i) => i.id === lightboxItem.id) : -1;

  const stats = [
    { value: '14+', label: 'Years of Artistry' },
    { value: '500+', label: 'Brides & Shoots Styled' },
    { value: 'HD & Airbrush', label: 'Customized Finishes' },
    { value: '8 Areas', label: 'Across Bengaluru & Beyond' },
  ];

  const steps = [
    {
      num: '01',
      title: 'Share Your Date & Event',
      desc: 'Send your wedding or shoot details, venue lighting, and outfit tones via the consultation form.',
    },
    {
      num: '02',
      title: 'Consult & Optional Trial',
      desc: 'We discuss skin type, undertone harmony, jewelry pairing, and whether HD or airbrush suits you best.',
    },
    {
      num: '03',
      title: 'Pre-Event Skin Prep Plan',
      desc: 'Receive a calm, practical hydration timeline so your skin arrives smooth and balanced on the day.',
    },
    {
      num: '04',
      title: 'Camera-Ready Styling',
      desc: 'Relaxed, punctual execution with sanitized brushes, draping, hairstyling, and final portrait checks.',
    },
  ];

  return (
    <div>
      {/* Split-Screen Editorial Hero */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="text-xs tracking-[0.18em] uppercase text-[#C8215A]"
            >
              Rabina Mahato Makeup &amp; Academy
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mt-4 font-serif text-[clamp(2.4rem,4.6vw,4.2rem)] leading-[1.08] tracking-tight text-[#4A2530]"
            >
              Bridal &amp; Editorial Makeup That Reads Flawless on Camera
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-[#5C4E52] max-w-[52ch]"
            >
              Bespoke HD and airbrush artistry for weddings, engagements, receptions, fashion editorials, and intimate self-grooming workshops — crafted to feel effortless in person.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium bg-white border border-[#4A2530]/25 text-[#4A2530] hover:border-[#E62E6B] hover:text-[#C8215A] transition-colors whitespace-nowrap shrink-0"
              >
                Book Free Consult
              </Link>
            </motion.div>
            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-[#5C4E52]">
              <Link to="/search" className="inline-flex items-center gap-1.5 hover:text-[#C8215A] transition-colors">
                <Search className="w-3.5 h-3.5" />
                Search Looks &amp; Guides
              </Link>
              <Link to="/saved" className="inline-flex items-center gap-1.5 hover:text-[#C8215A] transition-colors">
                <Bookmark className="w-3.5 h-3.5" />
                Saved Moodboard ({savedLooks.length})
              </Link>
              <Link to="/experience" className="hover:text-[#C8215A] transition-colors">
                Try Look Planner →
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 relative"
          >
            <div className="w-full h-full min-h-[380px] sm:min-h-[480px] lg:min-h-[580px] border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden">
              <SafeImage
                src={ASSETS.bridalHero}
                alt="Signature bridal makeup look by Rabina Mahato in a crimson Kanjeevaram silk saree with gold temple jewelry"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Highlights Strip */}
        <Reveal delay={0.12} className="mt-10 sm:mt-14 pt-8 border-t border-[#F1DCE3]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-2xl sm:text-3xl text-[#4A2530] tabular-nums">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-[#5C4E52]">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <MarqueeDivider />

      {/* Featured Portfolio Section */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Selected Work</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Portfolio Across Every Occasion
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#C8215A] hover:gap-2.5 transition-all whitespace-nowrap shrink-0"
          >
            View Complete Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featuredLooks.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <PortfolioCard item={item} onOpenLightbox={setLightboxItem} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Services Overview Band */}
      <section className="bg-white border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Services &amp; Pricing</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Tailored Artistry Starting at ₹8,000
            </h2>
            <p className="mt-3 text-[15px] text-[#5C4E52] leading-relaxed">
              Every package is customized to your skin type, outfit palette, lighting environment, and event duration. Indicative starting figures are shown below.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#F1DCE3] border border-[#F1DCE3]">
            {SERVICES.slice(0, 6).map((service) => (
              <StaggerItem key={service.slug} className="group bg-[#FAF8F4] flex flex-col justify-between overflow-hidden">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#FBE9F0] border-b border-[#F1DCE3] shrink-0">
                  <SafeImage
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 text-xs text-[#5C4E52]">
                      <span>{service.category}</span>
                      <span className="font-medium text-[#C8215A] tabular-nums">
                        From {service.startingPrice}
                      </span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl text-[#4A2530] leading-snug">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#5C4E52] leading-relaxed">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    to={`/services/${service.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[#4A2530] hover:text-[#C8215A] transition-colors"
                  >
                    Service details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-8 flex justify-start">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C8215A] hover:underline"
            >
              Compare HD vs. Airbrush &amp; view all services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Academy & Self-Grooming Split */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-7 overflow-hidden border border-[#F1DCE3] bg-[#FBE9F0]">
            <SafeImage
              src={ASSETS.studioAcademy}
              alt="Rabina Mahato Makeup Academy vanity setup with sanitized brushes and neutral palettes"
              className="w-full h-full object-cover object-center min-h-[280px] sm:min-h-[380px]"
            />
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Rabina Mahato Academy</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530] leading-tight">
              Master the Art of Makeup, Hands-On
            </h2>
            <p className="mt-4 text-[15px] text-[#5C4E52] leading-relaxed">
              Small-batch cohorts crafted for both aspiring makeup artists and working women looking to master a polished everyday self-grooming routine. Every session prioritizes hygiene, undertone literacy, and practical practice.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/academy"
                className="px-5 py-3 text-sm font-medium bg-[#4A2530] text-white hover:bg-[#C8215A] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Courses
              </Link>
              <Link
                to="/academy#self-grooming"
                className="px-5 py-3 text-sm font-medium bg-white border border-[#F1DCE3] text-[#4A2530] hover:border-[#4A2530] transition-colors whitespace-nowrap shrink-0"
              >
                Self-Grooming Classes
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Behind the Brush — YouTube Blank Placeholder Showcase */}
      <section className="bg-[#FAF8F4] border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Behind the Brush</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              Process Reels &amp; Studio Walkthroughs
            </h2>
            <p className="mt-3 text-sm text-[#5C4E52]">
              A closer look at skin preparation, luminous base layering, and soft editorial finishes from recent sessions.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl">
            {REEL_PLACEHOLDERS.map((reel) => (
              <YouTubePlaceholder
                key={reel.id}
                title={reel.title}
                subtitle={reel.subtitle}
                aspect={reel.aspect}
                note={reel.note}
                thumbnail={reel.thumbnail}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Booking Journey */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <Reveal className="max-w-xl mb-12">
          <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">How Booking Works</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
            From Enquiry to Wedding Day
          </h2>
        </Reveal>
        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <StaggerItem key={s.num} className="pt-5 border-t border-[#4A2530]/20">
              <p className="font-serif text-2xl text-[#C8215A] tabular-nums">{s.num}.</p>
              <h3 className="mt-2 font-serif text-xl text-[#4A2530]">{s.title}</h3>
              <p className="mt-2 text-sm text-[#5C4E52] leading-relaxed">{s.desc}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Featured Testimonials */}
      <section className="bg-[#FBE9F0]/55 border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Happy Clients</p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
                Kind Words From Brides &amp; Students
              </h2>
            </div>
            <Link to="/testimonials" className="text-sm font-medium text-[#C8215A] hover:underline">
              Read all reviews &amp; share yours →
            </Link>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.slice(0, 3).map((rev) => (
              <StaggerItem key={rev.id} className="bg-white border border-[#F1DCE3] p-7 flex flex-col justify-between">
                <p className="font-serif text-lg leading-relaxed text-[#4A2530]">
                  “{rev.quote}”
                </p>
                <div className="mt-6 pt-4 border-t border-[#F1DCE3] flex items-center gap-3.5">
                  {rev.image && (
                    <SafeImage
                      src={rev.image}
                      alt={rev.name}
                      className="w-11 h-11 rounded-full object-cover object-top shrink-0 border border-[#F1DCE3]"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#4A2530]">{rev.name}</p>
                    <p className="text-xs text-[#5C4E52] mt-0.5 truncate">
                      {rev.role} · {rev.location}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-[920px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <Reveal className="text-center mb-10">
          <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Common Questions</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
            Everything You Might Ask Before Booking
          </h2>
        </Reveal>
        <FaqAccordion items={FAQS.slice(0, 5)} />
        <div className="mt-8 text-center">
          <Link to="/faq" className="text-sm font-medium text-[#C8215A] hover:underline">
            View all frequently asked questions →
          </Link>
        </div>
      </section>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        hasPrev={featuredIndex > 0}
        hasNext={featuredIndex >= 0 && featuredIndex < featuredLooks.length - 1}
        onPrev={() => setLightboxItem(featuredLooks[featuredIndex - 1])}
        onNext={() => setLightboxItem(featuredLooks[featuredIndex + 1])}
      />
    </div>
  );
}
