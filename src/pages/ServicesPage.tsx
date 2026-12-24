import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const ServicesPage: React.FC = () => {
  const { services, clinicSettings } = useClinicData();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(services.map((s) => s.category)))],
    [services]
  );

  const filtered = useMemo(() => {
    return services.filter((svc) => {
      const catOk = selectedCategory === 'All' || svc.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const searchOk =
        !q ||
        svc.title.toLowerCase().includes(q) ||
        svc.shortDescription.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [services, selectedCategory, query]);

  return (
    <>
      <SeoHead
        title={`Physiotherapy Services | ${clinicSettings.clinicName}`}
        description="Explore orthopedic physiotherapy, sports rehabilitation, back & neck pain treatment, post-surgical recovery, and home physiotherapy."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Services</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight mb-4">
            Physiotherapy & rehabilitation services
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Every treatment program is tailored around your clinical evaluation, comfort, and daily functional goals.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search & Interactive Category Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F4F7FB] rounded-xl border border-[#E2E8F0]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-white text-[#00285E] shadow-xs'
                    : 'text-[#475569] hover:text-[#00285E]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services..."
              aria-label="Search physiotherapy services"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-[#E2E8F0] rounded-2xl bg-[#F4F7FB]">
            <p className="text-base font-semibold text-[#00285E] mb-1">No matching services found</p>
            <p className="text-sm text-[#64748B]">Try another search term or select "All".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((svc) => (
              <Link
                key={svc.id}
                to={`/services/${svc.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:border-[#00285E]/40 transition-colors"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#E7EEF7]">
                  <SafeImage
                    src={svc.imageUrl}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackLabel={svc.title}
                  />
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#EA5800] mb-1.5">{svc.category}</p>
                    <h2 className="text-xl font-bold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-2">
                      {svc.title}
                    </h2>
                    <p className="text-sm text-[#475569] leading-relaxed">{svc.shortDescription}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-sm font-semibold text-[#00285E]">
                    <span>View details</span>
                    <ArrowRight className="w-4 h-4 text-[#FF6B00]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
};

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { services, clinicSettings } = useClinicData();

  const service = services.find((s) => s.slug === slug);
  const related = services.filter((s) => s.slug !== slug).slice(0, 3);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#00285E] mb-3">Service not found</h1>
        <p className="text-sm text-[#475569] mb-6">
          This service may have been renamed or removed by the clinic.
        </p>
        <Link
          to="/services"
          className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
        >
          Back to Services
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={service.seoTitle || `${service.title} | ${clinicSettings.clinicName}`}
        description={service.seoDescription || service.shortDescription}
        ogImage={service.imageUrl}
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#00285E] mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            All Services
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#EA5800] mb-2">{service.category}</p>
              <h1 className="text-4xl font-bold text-[#00285E] tracking-tight mb-4">
                {service.title}
              </h1>
              <p className="text-base text-[#334155] leading-relaxed mb-7">
                {service.shortDescription}
              </p>
              <Link
                to={`/book-appointment?service=${encodeURIComponent(service.id)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
              >
                Book Appointment for {service.title}
              </Link>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
                <SafeImage src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-[#00285E] mb-3">Overview</h2>
              <p className="text-[#334155] leading-relaxed">{service.overview}</p>
            </div>

            {service.symptoms?.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-[#00285E] mb-3">Common Symptoms</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#334155]">
                  {service.symptoms.map((sym, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.causes?.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-[#00285E] mb-3">Possible Causes</h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#334155]">
                  {service.causes.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-2xl font-bold text-[#00285E] mb-3">Our Treatment Approach</h2>
              <p className="text-[#334155] leading-relaxed">{service.treatmentApproach}</p>
            </div>

            {service.benefits?.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-[#00285E] mb-3">Expected Benefits</h2>
                <ul className="space-y-2 text-sm text-[#334155]">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#00285E] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0]">
              <p className="text-xs text-[#64748B] leading-relaxed">
                <strong>Medical Disclaimer:</strong> Treatment plans vary by individual assessment. The information above is educational and not a substitute for an in-person physiotherapy or medical consultation.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E8F0] rounded-2xl p-6 bg-white">
              <h3 className="text-lg font-bold text-[#00285E] mb-4">Quick Details</h3>
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="text-[#64748B]">Who Benefits</dt>
                  <dd className="text-[#001D4A] mt-1 leading-relaxed">{service.whoNeeds}</dd>
                </div>
                <div className="pt-3 border-t border-[#F1F5F9]">
                  <dt className="text-[#64748B]">What to Expect</dt>
                  <dd className="text-[#001D4A] mt-1 leading-relaxed">{service.whatToExpect}</dd>
                </div>
                <div className="pt-3 border-t border-[#F1F5F9]">
                  <dt className="text-[#64748B]">Typical Frequency</dt>
                  <dd className="text-[#001D4A] mt-1 leading-relaxed">{service.sessionFrequency}</dd>
                </div>
              </dl>
              <Link
                to={`/book-appointment?service=${encodeURIComponent(service.id)}`}
                className="mt-6 w-full inline-flex justify-center px-5 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
              >
                Schedule Assessment
              </Link>
            </div>

            {related.length > 0 && (
              <div className="border border-[#E2E8F0] rounded-2xl p-6 bg-[#F4F7FB]">
                <h3 className="text-base font-bold text-[#00285E] mb-4">Related Services</h3>
                <ul className="space-y-3 text-sm">
                  {related.map((item) => (
                    <li key={item.id}>
                      <Link
                        to={`/services/${item.slug}`}
                        className="flex items-center justify-between text-[#334155] hover:text-[#FF6B00] font-medium"
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>
    </>
  );
};
