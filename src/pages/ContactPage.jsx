import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Trash2, CheckCircle2 } from 'lucide-react';
import { SITE } from '../data/siteConfig.js';
import { PORTFOLIO_ITEMS } from '../data/portfolioData.js';
import { useStudio } from '../context/StudioContext.jsx';
import { ASSETS } from '../data/assets.js';
import SafeImage from '../components/SafeImage.jsx';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { enquiries, addEnquiry, deleteEnquiry, savedLooks } = useStudio();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    service: searchParams.get('service') || 'Bridal Makeup (HD & Airbrush)',
    venue: '',
    notes: searchParams.get('look')
      ? `Interested in portfolio reference: ${searchParams.get('look')}`
      : '',
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const svc = searchParams.get('service');
    const look = searchParams.get('look');
    if (svc || look) {
      setForm((prev) => ({
        ...prev,
        service: svc || prev.service,
        notes: look ? `Interested in portfolio reference: ${look}` : prev.notes,
      }));
    }
  }, [searchParams]);

  const savedLookTitles = PORTFOLIO_ITEMS.filter((p) => savedLooks.includes(p.id)).map((p) => p.title);

  const handleAttachSaved = () => {
    if (savedLookTitles.length === 0) return;
    setForm((prev) => ({
      ...prev,
      notes: `${prev.notes ? `${prev.notes}\n` : ''}Saved moodboard looks: ${savedLookTitles.join(', ')}`,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (form.phone.trim().length < 7) {
      setError('Please provide a valid phone number.');
      return;
    }

    setError('');
    addEnquiry({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      venue: form.venue.trim(),
      notes: form.notes.trim(),
    });
    setSuccessMsg(
      'Demo enquiry saved locally in this browser. No email or real booking has been sent to a server.'
    );
    setForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      service: 'Bridal Makeup (HD & Airbrush)',
      venue: '',
      notes: '',
    });
  };

  return (
    <div className="max-w-[1320px] mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">
      <div className="border-b border-[#F1DCE3] pb-10 max-w-3xl">
        <p className="text-xs tracking-[0.18em] uppercase text-[#C8215A]">Contact &amp; Enquiries</p>
        <h1 className="mt-3 font-serif text-[clamp(2.2rem,4.3vw,3.8rem)] leading-[1.08] text-[#4A2530]">
          Let’s Talk About Your Date
        </h1>
        <p className="mt-4 text-base text-[#5C4E52] leading-relaxed">
          Share your occasion, venue, and preferred finish to request availability. Because this is a static site, enquiries submitted here are safely saved as local demos in your browser.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 bg-white border border-[#F1DCE3] p-7 sm:p-10">
          <h2 className="font-serif text-2xl text-[#4A2530] mb-6">Consultation Enquiry Form</h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs text-[#4A2530] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="c-phone" className="block text-xs text-[#4A2530] mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                  placeholder="+91 ..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-email" className="block text-xs text-[#4A2530] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="c-date" className="block text-xs text-[#4A2530] mb-1.5">
                  Preferred Date
                </label>
                <input
                  id="c-date"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-service" className="block text-xs text-[#4A2530] mb-1.5">
                  Service / Course Interest
                </label>
                <select
                  id="c-service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                >
                  <option>Bridal Makeup (HD &amp; Airbrush)</option>
                  <option>Engagement &amp; Reception</option>
                  <option>Party &amp; Family Styling</option>
                  <option>Editorial &amp; Fashion</option>
                  <option>Groom Grooming</option>
                  <option>Bridal Makeup Trial</option>
                  <option>Professional Makeup Course</option>
                  <option>Weekend Self-Grooming Workshop</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-venue" className="block text-xs text-[#4A2530] mb-1.5">
                  Venue / Neighborhood
                </label>
                <input
                  id="c-venue"
                  type="text"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                  placeholder="e.g. Jayanagar / Indiranagar"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="c-notes" className="text-xs text-[#4A2530]">
                  Outfit Colors, Skin Notes or Questions
                </label>
                {savedLookTitles.length > 0 && (
                  <button
                    type="button"
                    onClick={handleAttachSaved}
                    className="text-xs text-[#C8215A] hover:underline cursor-pointer"
                  >
                    Attach saved moodboard ({savedLookTitles.length})
                  </button>
                )}
              </div>
              <textarea
                id="c-notes"
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#F1DCE3] focus:border-[#E62E6B] outline-none"
                placeholder="Tell us about your saree/lehenga tones, ceremony lighting, or course goals..."
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#C8215A] bg-[#FBE9F0] px-3.5 py-2.5 border border-[#E62E6B]/30">
                {error}
              </p>
            )}
            {successMsg && (
              <div role="status" className="flex items-start gap-2.5 text-xs text-[#4A2530] bg-[#FBE9F0] px-4 py-3 border border-[#E62E6B]/40">
                <CheckCircle2 className="w-4 h-4 text-[#C8215A] shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3.5 text-sm font-medium bg-[#E62E6B] text-white hover:bg-[#D6245F] transition-colors cursor-pointer"
            >
              Submit Demo Enquiry
            </button>
          </form>
        </div>

        {/* Studio Details & Saved Local Enquiries */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#FBE9F0]/60 border border-[#F1DCE3] overflow-hidden text-sm">
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#F1DCE3] bg-[#FBE9F0]">
              <SafeImage
                src={ASSETS.studioAcademy}
                alt="Rabina Mahato Makeup & Academy studio vanity and consultation area"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#4A2530]">Studio Details</h2>
              <p className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" />
                <a href={SITE.phoneHref} className="hover:text-[#C8215A]">{SITE.phoneDisplay}</a>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-[#C8215A] break-all">{SITE.email}</a>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" />
                <span className="text-[#5C4E52]">{SITE.address}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-[#C8215A] shrink-0" />
                <span className="text-[#5C4E52]">{SITE.hours}</span>
              </p>
              <p className="pt-3 border-t border-[#F1DCE3] text-xs text-[#5C4E52]">
                Illustrative studio details displayed for this static frontend demonstration.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#F1DCE3] p-7">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl text-[#4A2530]">
                Saved Demo Enquiries ({enquiries.length})
              </h2>
              <Link to="/saved" className="text-xs text-[#C8215A] hover:underline">
                Moodboard →
              </Link>
            </div>
            {enquiries.length === 0 ? (
              <p className="text-sm text-[#5C4E52]">
                Enquiries you submit here appear in this browser-local log so you can verify persistence after refreshing.
              </p>
            ) : (
              <ul className="divide-y divide-[#F1DCE3] text-sm">
                {enquiries.map((enq) => (
                  <li key={enq.id} className="py-3.5 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium text-[#4A2530]">{enq.name}</p>
                      <p className="text-xs text-[#5C4E52] mt-0.5">
                        {enq.service} {enq.date ? `· ${enq.date}` : ''}
                      </p>
                      {enq.notes && (
                        <p className="text-xs text-[#5C4E52] mt-1 line-clamp-2">{enq.notes}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteEnquiry(enq.id)}
                      aria-label={`Delete enquiry from ${enq.name}`}
                      className="p-1.5 text-[#5C4E52] hover:text-[#C8215A] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
