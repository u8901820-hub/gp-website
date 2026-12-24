import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const ConditionsPage: React.FC = () => {
  const { conditions, clinicSettings } = useClinicData();
  const [selectedCat, setSelectedCat] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(conditions.map((c) => c.category)))],
    [conditions]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return conditions.filter(
      (c) =>
        (selectedCat === 'All' || c.category === selectedCat) &&
        (!q || c.title.toLowerCase().includes(q) || c.overview.toLowerCase().includes(q))
    );
  }, [conditions, selectedCat, query]);

  return (
    <>
      <SeoHead
        title={`Conditions We Treat | ${clinicSettings.clinicName}`}
        description="Evidence-informed physiotherapy support for back pain, neck strain, shoulder pain, knee arthritis, sports injuries, and post-surgical stiffness."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Conditions We Treat</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight mb-4">
            Practical guidance for pain & mobility conditions
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Browse common orthopedic, spine, sports, postural, and age-related conditions supported at our clinic.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-1 p-1 bg-[#F4F7FB] border border-[#E2E8F0] rounded-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCat === cat ? 'bg-white text-[#00285E] shadow-xs' : 'text-[#475569] hover:text-[#00285E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search conditions..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <Link
              key={item.id}
              to={`/conditions/${item.slug}`}
              className="group bg-white border border-[#E2E8F0] rounded-2xl p-6 hover:border-[#00285E]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#EA5800] mb-2">{item.category}</p>
                <h2 className="text-xl font-bold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-2">
                  {item.title}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed line-clamp-3">
                  {item.overview}
                </p>
              </div>
              <span className="mt-5 pt-4 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-sm font-semibold text-[#00285E]">
                View care guide <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};

export const ConditionDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { conditions, clinicSettings } = useClinicData();
  const item = conditions.find((c) => c.slug === slug);

  if (!item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#00285E] mb-3">Condition guide not found</h1>
        <Link to="/conditions" className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">
          All Conditions
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${item.title} | ${clinicSettings.clinicName}`}
        description={item.overview.slice(0, 155)}
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/conditions" className="inline-flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#00285E] mb-5">
            <ArrowLeft className="w-4 h-4" /> All Conditions
          </Link>
          <p className="text-sm font-semibold text-[#EA5800] mb-2">{item.category}</p>
          <h1 className="text-4xl font-bold text-[#00285E] tracking-tight mb-4">{item.title}</h1>
          <p className="text-base text-[#334155] leading-relaxed max-w-3xl">{item.overview}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="aspect-[16/8] rounded-2xl overflow-hidden border border-[#E2E8F0]">
          <SafeImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#E2E8F0] rounded-2xl p-6">
            <h2 className="text-xl font-bold text-[#00285E] mb-3">Common Symptoms</h2>
            <ul className="space-y-2 text-sm text-[#334155]">
              {item.symptoms?.map((s, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-[#E2E8F0] rounded-2xl p-6">
            <h2 className="text-xl font-bold text-[#00285E] mb-3">Possible Causes</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[#334155]">
              {item.causes?.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#00285E] mb-3">How Physiotherapy Can Help</h2>
          <p className="text-[#334155] leading-relaxed">{item.howPhysioHelps}</p>
        </div>

        {item.treatmentApproaches?.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-[#00285E] mb-3">Treatment Approaches</h2>
            <div className="flex flex-wrap gap-2 text-sm font-medium text-[#00285E]">
              {item.treatmentApproaches.map((t, i) => (
                <span key={i} className="px-4 py-2 rounded-lg bg-[#F4F7FB] border border-[#E2E8F0]">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-2xl font-bold text-[#00285E] mb-3">Rehabilitation Outlook</h2>
          <p className="text-[#334155] leading-relaxed">{item.rehabilitationInfo}</p>
        </div>

        <div className="rounded-2xl bg-[#00285E] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-1">Need a personal assessment for {item.title.toLowerCase()}?</h3>
            <p className="text-sm text-white/80">Book a 1-on-1 evaluation at our clinic or request a home visit.</p>
          </div>
          <Link
            to="/book-appointment"
            className="px-6 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            Book Appointment
          </Link>
        </div>

        <p className="text-xs text-[#64748B] leading-relaxed pt-4 border-t border-[#E2E8F0]">
          Healthcare Disclaimer: This condition guide is intended solely for patient education and does not replace professional medical diagnosis. Seek urgent medical attention for severe sudden numbness, progressive weakness, chest pain, or loss of bowel/bladder control.
        </p>
      </section>
    </>
  );
};
