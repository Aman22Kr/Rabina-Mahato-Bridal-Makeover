import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/assets.js';
import { Reveal, StaggerGroup, StaggerItem } from '../components/MotionPrimitives.jsx';
import SafeImage from '../components/SafeImage.jsx';

export default function AboutPage() {
  const pillars = [
    {
      num: '01',
      title: 'Skin-First Philosophy',
      text: 'Long-wear makeup starts with calm, hydrated skin prep. We balance barrier moisture and oil control before opening a single pigment palette.',
    },
    {
      num: '02',
      title: 'Hospital-Grade Hygiene',
      text: 'Every client enjoys freshly sanitized brush sets, stainless steel mixing plates, disposable mascara wands, and sealed-tip applicators.',
    },
    {
      num: '03',
      title: 'Camera & Daylight Precision',
      text: 'Looks are checked under natural window light and warm evening fixtures so shades harmonize across candid photography and 4K film.',
    },
  ];

  const brands = [
    'MAC Cosmetics',
    'Bobbi Brown',
    'Estée Lauder',
    'NARS',
    'Charlotte Tilbury',
    'Huda Beauty',
    'Lancôme',
    'Anastasia Beverly Hills',
    'Kryolan',
    'Temptu Airbrush',
  ];

  return (
    <div>
      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">About Rabina Mahato</p>
            <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.2vw,3.75rem)] leading-[1.08] text-[#4A2530]">
              Calm Craftsmanship for Your Most Photographed Days
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#5C4E52]">
              Rabina Mahato Makeup &amp; Academy was built on a quiet conviction: great makeup should never disguise the person wearing it. Over fourteen years of bridal mornings, fashion shoots, and hands-on workshops, our focus has stayed on luminous skin, flattering structure, and serene execution.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5C4E52]">
              Whether guiding a bride through her morning muhurtham in Bengaluru, collaborating with a handloom designer on a studio campaign, or teaching a beginner how to pick her exact foundation shade, every session is tailored around real life — never templates or heavy filters.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors"
              >
                Explore the Portfolio
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 text-sm border border-[#4A2530]/30 text-[#4A2530] hover:border-[#E62E6B] hover:text-[#C8215A] transition-colors"
              >
                Schedule a Consult
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden min-h-[380px]">
            <SafeImage
              src={ASSETS.artistBridalSession}
              alt="Rabina Mahato blending soft bridal eyeshadow at an illuminated studio vanity"
              loading="eager"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-[#F1DCE3] py-16 sm:py-22">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10">
          <Reveal className="max-w-xl mb-12">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">Studio Standards</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#4A2530]">
              What Defines Every Appointment
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {pillars.map((p) => (
              <StaggerItem key={p.num} className="pt-5 border-t border-[#F1DCE3]">
                <p className="font-serif text-2xl text-[#C8215A] tabular-nums">{p.num}.</p>
                <h3 className="mt-2 font-serif text-2xl text-[#4A2530]">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C4E52]">{p.text}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-16 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#C8215A]">The Studio Kit</p>
            <h2 className="mt-2 font-serif text-3xl text-[#4A2530]">
              Curated International Formulations
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#5C4E52]">
              We work with skin-tested global brands selected for climate resilience, undertone accuracy across South Asian complexions, and flashback-free photography performance.
            </p>
            <p className="mt-6 text-sm text-[#4A2530] leading-loose">
              {brands.join(' · ')}
            </p>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden">
              <SafeImage
                src={ASSETS.skinPrepFlatlay}
                alt="Curated skincare prep serums, rosewater mist, sponges, and fresh jasmine flatlay on marble"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
            <div className="border border-[#F1DCE3] bg-[#FBE9F0] overflow-hidden">
              <SafeImage
                src={ASSETS.studioAcademy}
                alt="Clean organized makeup studio kit and vanity table at Rabina Mahato Makeup & Academy"
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
