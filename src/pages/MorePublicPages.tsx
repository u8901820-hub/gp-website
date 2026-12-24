import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, MapPin, Star } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const TestimonialsPage: React.FC = () => {
  const { testimonials, clinicSettings } = useClinicData();

  return (
    <>
      <SeoHead
        title={`Patient Testimonials | ${clinicSettings.clinicName}`}
        description="Verified patient feedback and recovery stories from Gautham Srinivas Physiotherapy."
      />
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Testimonials</p>
          <h1 className="text-4xl font-bold text-[#00285E] mb-3">Patient recovery experiences</h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Every review published on this page is approved by clinic administrators from genuine patient feedback.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {testimonials.length === 0 ? (
          <div className="border border-[#E2E8F0] rounded-2xl p-10 text-center bg-[#F4F7FB] max-w-2xl mx-auto">
            <h2 className="text-xl font-bold text-[#00285E] mb-2">No published testimonials yet</h2>
            <p className="text-sm text-[#475569] mb-6">
              We strictly avoid fabricated or placeholder reviews. Once clinic administrators add and approve real patient testimonials, they appear here automatically across all devices.
            </p>
            <Link to="/contact" className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">
              Share Your Recovery Story
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <article key={t.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 text-[#FF6B00] mb-4">
                    {Array.from({ length: Math.max(1, Math.min(5, t.rating)) }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FF6B00]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#334155] leading-relaxed mb-5">“{t.content}”</p>
                </div>
                <div className="pt-4 border-t border-[#F1F5F9]">
                  <p className="text-sm font-bold text-[#00285E]">{t.patientName}</p>
                  {t.service && <p className="text-xs text-[#64748B]">{t.service}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export const GalleryPage: React.FC = () => {
  const { gallery, clinicSettings } = useClinicData();
  const [cat, setCat] = useState('All');
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(gallery.map((g) => g.category)))],
    [gallery]
  );
  const filtered = gallery.filter((g) => cat === 'All' || g.category === cat);

  return (
    <>
      <SeoHead
        title={`Clinic Gallery | ${clinicSettings.clinicName}`}
        description="Explore our treatment rooms, active rehabilitation floor, equipment, and home physiotherapy care."
      />
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Gallery</p>
          <h1 className="text-4xl font-bold text-[#00285E] mb-3">Inside our clinic</h1>
          <p className="text-base text-[#475569]">Bright, clean spaces designed for focused recovery.</p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-1 p-1 bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl w-fit mb-10">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                cat === c ? 'bg-white text-[#00285E] shadow-xs' : 'text-[#475569]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <figure key={item.id} className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] bg-[#E7EEF7] overflow-hidden">
                {item.mediaType === 'video' ? (
                  <video src={item.mediaUrl} controls className="w-full h-full object-cover" />
                ) : (
                  <SafeImage src={item.mediaUrl} alt={item.title} className="w-full h-full object-cover" />
                )}
              </div>
              <figcaption className="p-4">
                <p className="text-xs text-[#EA5800] mb-0.5">{item.category}</p>
                <p className="text-sm font-semibold text-[#00285E]">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
};

export const FaqPage: React.FC = () => {
  const { faqs, clinicSettings } = useClinicData();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const [cat, setCat] = useState('All');

  const cats = useMemo(() => ['All', ...Array.from(new Set(faqs.map((f) => f.category)))], [faqs]);
  const filtered = faqs.filter((f) => cat === 'All' || f.category === cat);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: filtered.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title={`Frequently Asked Questions | ${clinicSettings.clinicName}`}
        description="Answers to common questions about physiotherapy visits, appointments, attire, and home visits."
        schema={faqSchema}
      />
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Patient FAQs</p>
          <h1 className="text-4xl font-bold text-[#00285E] mb-3">Frequently asked questions</h1>
          <p className="text-base text-[#475569]">Clear answers to help you prepare comfortably for your visit.</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-1 p-1 bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl w-fit mb-8">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold ${
                cat === c ? 'bg-white text-[#00285E] shadow-xs' : 'text-[#475569]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
          {filtered.map((faq) => {
            const open = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : faq.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                >
                  <div>
                    <p className="text-xs text-[#EA5800] mb-1">{faq.category}</p>
                    <span className="text-base font-semibold text-[#00285E]">{faq.question}</span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-[#FF6B00] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && <p className="pb-5 text-sm text-[#475569] leading-relaxed">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export const PackagesPage: React.FC = () => {
  const { packages, clinicSettings } = useClinicData();

  return (
    <>
      <SeoHead
        title={`Care Packages & Consultation Fees | ${clinicSettings.clinicName}`}
        description="Admin-managed consultation fees, multi-session recovery plans, and home physiotherapy packages."
      />
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Care Packages</p>
          <h1 className="text-4xl font-bold text-[#00285E] mb-3">Transparent consultation & rehab plans</h1>
          <p className="text-base text-[#475569] max-w-2xl">
            All fees and session packages are managed directly by our clinic administration without hidden charges.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#00285E] mb-2">{pkg.name}</h2>
                <p className="text-sm text-[#475569] mb-5">{pkg.description}</p>
                <p className="text-3xl font-bold text-[#00285E] tabular-nums mb-1">
                  {pkg.currency === 'INR' ? '₹' : `${pkg.currency} `}{pkg.price.toLocaleString()}
                </p>
                <p className="text-xs text-[#64748B] mb-6">{pkg.sessions} · {pkg.validity}</p>
                <ul className="space-y-2 text-sm text-[#334155] mb-6">
                  {pkg.features?.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/book-appointment"
                className="w-full text-center px-4 py-2.5 rounded-lg bg-[#00285E] hover:bg-[#FF6B00] text-white text-sm font-semibold transition-colors"
              >
                Book Plan
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export const HomePhysioPage: React.FC = () => {
  const { homeAreas, clinicSettings } = useClinicData();

  return (
    <>
      <SeoHead
        title={`Home Physiotherapy Visits | ${clinicSettings.clinicName}`}
        description="Qualified physiotherapists visiting your home for post-surgical recovery, seniors, and neurological mobility support."
        ogImage={BRAND_ASSETS.homeVisit}
      />
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#EA5800] mb-2">Home Physiotherapy</p>
            <h1 className="text-4xl font-bold text-[#00285E] tracking-tight mb-4">
              Expert rehabilitation in the comfort of your home
            </h1>
            <p className="text-base text-[#475569] leading-relaxed mb-7">
              Designed for seniors, post-operative patients, neurological recovery, or anyone who prefers focused one-on-one physiotherapy without commuting.
            </p>
            <Link
              to="/book-appointment?type=home"
              className="inline-flex px-6 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold"
            >
              Request Home Visit
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SafeImage src={BRAND_ASSETS.homeVisit} alt="Home visit physiotherapy session" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Who Can Benefit', desc: 'Older adults needing balance support, post-joint-replacement patients, stroke recovery families, and acute back pain patients unable to travel.' },
            { title: 'What We Bring', desc: 'Portable manual therapy tools, resistance bands, mobility assessment aids, and structured printed home routines.' },
            { title: 'Caregiver Coaching', desc: 'Clear safe transfer, stair-walking, and daily exercise guidance for family members supporting recovery between visits.' },
          ].map((card, i) => (
            <div key={i} className="pt-5 border-t border-[#E2E8F0]">
              <h2 className="text-lg font-bold text-[#00285E] mb-2">0{i + 1}. {card.title}</h2>
              <p className="text-sm text-[#475569] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#00285E] mb-5">Currently Served Areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homeAreas.map((area) => (
              <div key={area.id} className="p-5 rounded-2xl border border-[#E2E8F0] bg-white">
                <div className="flex items-center gap-2 text-[#00285E] font-semibold mb-1">
                  <MapPin className="w-4 h-4 text-[#FF6B00]" />
                  <span>{area.name}</span>
                </div>
                <p className="text-xs text-[#64748B]">{area.city}</p>
                {area.travelNote && <p className="text-xs text-[#475569] mt-2">{area.travelNote}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const LegalPage: React.FC<{ pageKey: string }> = ({ pageKey }) => {
  const { legalPages, clinicSettings } = useClinicData();
  const page = legalPages[pageKey];

  if (!page) return null;
  const cleanHtml = page.htmlContent
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '');

  return (
    <>
      <SeoHead
        title={`${page.title} | ${clinicSettings.clinicName}`}
        description={`${page.title} for ${clinicSettings.clinicName}.`}
      />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <p className="text-xs text-[#EA5800] font-semibold mb-2">Last updated {page.lastUpdated}</p>
        <h1 className="text-4xl font-bold text-[#00285E] mb-8">{page.title}</h1>
        <div
          className="clinical-prose text-base"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />
      </section>
    </>
  );
};
