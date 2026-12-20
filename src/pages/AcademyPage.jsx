import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { ACADEMY_COURSES, FAQS } from '../data/servicesData.js';
import { ASSETS } from '../data/assets.js';
import { Reveal } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';
import YouTubePlaceholder from '../components/YouTubePlaceholder.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';

export default function AcademyPage() {
  const [selectedId, setSelectedId] = useState(ACADEMY_COURSES[0].id);
  const activeCourse = ACADEMY_COURSES.find((c) => c.id === selectedId) || ACADEMY_COURSES[0];
  const academyFaqs = FAQS.filter((f) => f.category === 'Academy' || f.category === 'Products & Hygiene');

  return (
    <div>
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-12 pb-14 border-b border-[#F1DCE3]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Rabina Mahato Academy</p>
            <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.8rem)] leading-[1.08] text-[#4A2530]">
              Professional Makeup Courses &amp; Self-Grooming
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#5C4E52]">
              Practical, small-cohort training built around skin science, undertone matching, editorial discipline, and repeatable bridal artistry — taught in a calm studio setting.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/contact?service=Academy%20Course%20Enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F]"
              >
                Request Upcoming Batch Dates
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden min-h-[300px]">
            <SafeImage
              src={ASSETS.studioAcademy}
              alt="Clean sunlit makeup vanity table at Rabina Mahato Academy"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Interactive Course Selector */}
      <section id="self-grooming" className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-14 sm:py-20">
        <Reveal className="mb-8">
          <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Curriculum Paths</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
            Choose Your Learning Track
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 divide-y divide-[#F1DCE3] border-y border-[#F1DCE3]">
            {ACADEMY_COURSES.map((course) => {
              const active = course.id === selectedId;
              return (
                <button
                  key={course.id}
                  type="button"
                  onClick={() => setSelectedId(course.id)}
                  className={`w-full text-left py-5 px-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#FBE9F0]' : 'hover:bg-white'
                  }`}
                >
                  <p className="text-xs text-[#5C4E52]">
                    {course.level} · {course.duration}
                  </p>
                  <p className={`mt-1 font-serif text-xl ${active ? 'text-[#C8215A]' : 'text-[#4A2530]'}`}>
                    {course.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white border border-[#F1DCE3] overflow-hidden">
            {activeCourse.image && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#FBE9F0] border-b border-[#F1DCE3]">
                <SafeImage
                  src={activeCourse.image}
                  alt={activeCourse.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}
            <div className="p-7 sm:p-10">
              <p className="text-xs text-[#5C4E52]">
                {activeCourse.level} · {activeCourse.duration} ·{' '}
                <span className="text-[#C8215A] font-medium tabular-nums">{activeCourse.fee}</span>
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#4A2530]">
                {activeCourse.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5C4E52]">
                {activeCourse.summary}
              </p>

              <h4 className="mt-7 mb-4 font-serif text-lg text-[#4A2530]">Module Breakdown</h4>
              <ul className="space-y-3 text-sm text-[#4A2530]">
                {activeCourse.modules.map((m) => (
                  <li key={m} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" strokeWidth={1.8} />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-[#F1DCE3] flex flex-wrap items-center gap-4">
                <Link
                  to={`/contact?service=${encodeURIComponent(activeCourse.title)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F]"
                >
                  Enquire for This Track
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/portfolio?category=academy"
                  className="text-sm text-[#4A2530] hover:text-[#C8215A]"
                >
                  See student classwork →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pb-14 sm:pb-20">
        <Reveal className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Inside the Studio</p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl text-[#4A2530]">
              Student Practice &amp; Kit Highlights
            </h2>
          </div>
          <Link to="/portfolio?category=academy" className="text-sm text-[#C8215A] hover:underline">
            Explore classwork gallery →
          </Link>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            { src: ASSETS.artistBridalSession, alt: 'Hands-on eye blending demonstration during a bridal module' },
            { src: ASSETS.emeraldBride, alt: 'Completed emerald Kanjeevaram bridal look from an intensive cohort' },
            { src: ASSETS.skinPrepFlatlay, alt: 'Skincare prep essentials, serums, and sponges arranged for class' },
            { src: ASSETS.studioAcademy, alt: 'Illuminated practice vanity station at Rabina Mahato Academy' },
          ].map((photo) => (
            <div key={photo.alt} className="border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden aspect-[4/3]">
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-[#F1DCE3] py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Studio Preview</p>
            <h2 className="mt-2 font-serif text-3xl text-[#4A2530]">
              Inside a Live Self-Grooming Session
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C4E52]">
              See how weekend cohorts practice skin prep, brush control, and natural lighting checks inside our studio.
            </p>
          </div>
          <div className="lg:col-span-7">
            <YouTubePlaceholder
              title="Academy Workshop Walkthrough"
              subtitle="16:9 Studio session preview"
              aspect="aspect-video"
              thumbnail={ASSETS.artistBridalSession}
            />
          </div>
        </div>
      </section>

      <section className="max-w-[920px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <h2 className="font-serif text-3xl text-[#4A2530] mb-8">Academy FAQs</h2>
        <FaqAccordion items={academyFaqs} />
      </section>
    </div>
  );
}
