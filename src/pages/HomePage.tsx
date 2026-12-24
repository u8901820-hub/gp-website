import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const {
    homepageContent,
    services,
    conditions,
    therapists,
    testimonials,
    blogs,
    faqs,
    clinicSettings,
    seoSettings,
  } = useClinicData();

  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const featuredServices = services.filter((s) => s.featured).slice(0, 5);
  const displayServices = featuredServices.length > 0 ? featuredServices : services.slice(0, 5);
  const featuredTherapist = therapists[0];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: clinicSettings.clinicName,
    description: seoSettings.metaDescription,
    telephone: clinicSettings.phone,
    email: clinicSettings.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinicSettings.address,
      addressLocality: clinicSettings.city,
    },
  };

  return (
    <>
      <SeoHead
        title={seoSettings.siteTitle}
        description={seoSettings.metaDescription}
        ogImage={BRAND_ASSETS.hero}
        schema={schema}
      />

      {/* 1. Hero Section — Split layout matched to Deep Navy + Orange logo */}
      <section className="relative bg-gradient-to-b from-[#F4F7FB] to-white overflow-hidden">
        {/* Subtle curved orange/navy visual motif echoing the logo arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full border-[3px] border-[#FF6B00]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full border-[2px] border-[#00285E]/10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#EA5800] mb-4">
                {homepageContent.heroEyebrow}
              </p>
              <h1 className="text-[clamp(2.35rem,4.4vw,3.85rem)] font-bold leading-[1.08] tracking-tight text-[#00285E] mb-6">
                Move Better. <span className="text-[#FF6B00]">Feel Better.</span> Live Better.
              </h1>
              <p className="text-base sm:text-lg text-[#334155] leading-relaxed max-w-xl mb-8">
                {homepageContent.heroSubheadline}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  <Calendar className="w-4 h-4" />
                  Book an Appointment
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#00285E] text-[#00285E] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#00285E]" />
                  1-on-1 Specialist Care
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span>Clinic & Home Visits</span>
                <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
                <span>{clinicSettings.workingHoursSummary}</span>
              </div>
            </div>

            {/* Right Dominant Hero Photography */}
            <div className="lg:col-span-6 relative">
              <div className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#E7EEF7]">
                <SafeImage
                  src={BRAND_ASSETS.hero}
                  alt="Physiotherapist assessing shoulder and spine posture at Gautham Srinivas Physiotherapy"
                  className="w-full h-full object-cover object-center"
                  fallbackLabel="Gautham Srinivas Physiotherapy Studio"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Statistics Strip below the hero split */}
          <div className="mt-10 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E8F0] border border-[#E2E8F0] rounded-2xl bg-white">
            {homepageContent.stats.map((stat, idx) => (
              <div key={idx} className="p-6 sm:p-7">
                <p className="text-2xl sm:text-3xl font-bold text-[#00285E] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-[#FF6B00] mt-1">{stat.label}</p>
                <p className="text-xs text-[#64748B] mt-1">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Clinic Introduction & Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SafeImage
                src={BRAND_ASSETS.interior}
                alt="Inside Gautham Srinivas Physiotherapy modern rehabilitation clinic"
                className="w-full h-full object-cover"
                fallbackLabel="Modern Rehabilitation Floor"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#EA5800] mb-3">About Our Approach</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight mb-5">
              {homepageContent.introTitle}
            </h2>
            <p className="text-base text-[#334155] leading-relaxed mb-8">
              {homepageContent.introBody}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {homepageContent.whyChooseItems.map((item, idx) => (
                <div key={idx} className="pt-4 border-t border-[#E2E8F0]">
                  <h3 className="text-base font-semibold text-[#00285E] mb-1.5">
                    0{idx + 1}. {item.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00285E] hover:text-[#FF6B00] transition-colors"
              >
                Read more about our clinic & values
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Physiotherapy Services — Asymmetric Bento Layout */}
      <section className="bg-[#F4F7FB] py-20 border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold text-[#EA5800] mb-2">Clinical Services</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight">
                Specialized physiotherapy care
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00285E] hover:text-[#FF6B00] transition-colors whitespace-nowrap"
            >
              View all {services.length} services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((svc, idx) => (
              <Link
                key={svc.id}
                to={`/services/${svc.slug}`}
                className={`group flex flex-col bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#00285E]/40 overflow-hidden transition-colors ${
                  idx === 0 ? 'lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                <div
                  className={`${
                    idx === 0
                      ? 'lg:w-1/2 aspect-[4/3] lg:aspect-auto'
                      : 'aspect-[4/3]'
                  } overflow-hidden bg-[#E7EEF7]`}
                >
                  <SafeImage
                    src={svc.imageUrl}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    fallbackLabel={svc.title}
                  />
                </div>
                <div className={`p-6 flex flex-col justify-between ${idx === 0 ? 'lg:w-1/2 lg:p-8' : ''}`}>
                  <div>
                    <p className="text-xs font-medium text-[#EA5800] mb-2">{svc.category}</p>
                    <h3 className={`${idx === 0 ? 'text-2xl' : 'text-lg'} font-bold text-[#00285E] mb-2 group-hover:text-[#FF6B00] transition-colors`}>
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {svc.shortDescription}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-sm font-semibold text-[#00285E]">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 text-[#FF6B00] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Conditions We Treat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#EA5800] mb-2">Conditions We Treat</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight">
              Support for everyday pain and injury recovery
            </h2>
          </div>
          <Link
            to="/conditions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00285E] hover:text-[#FF6B00] transition-colors whitespace-nowrap"
          >
            Explore all conditions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 border-t border-[#E2E8F0]">
          {conditions.slice(0, 6).map((cond) => (
            <Link
              key={cond.id}
              to={`/conditions/${cond.slug}`}
              className="group py-6 border-b border-[#E2E8F0] flex flex-col justify-between hover:bg-[#F4F7FB]/50 px-3 -mx-3 rounded-lg transition-colors"
            >
              <div>
                <p className="text-xs text-[#64748B] mb-1">{cond.category}</p>
                <h3 className="text-lg font-semibold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-1.5">
                  {cond.title}
                </h3>
                <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                  {cond.overview}
                </p>
              </div>
              <span className="mt-3 text-xs font-semibold text-[#00285E] inline-flex items-center gap-1">
                Read guide <ArrowRight className="w-3.5 h-3.5 text-[#FF6B00]" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Recovery Journey (4 Steps) */}
      <section className="bg-[#00285E] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#FF8528] mb-2">Treatment Approach</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Your structured path back to confident movement
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Clinical Assessment', desc: 'Detailed movement screen, pain history, and functional goal setting.' },
              { step: '02', title: 'Hands-On Relief', desc: 'Targeted manual therapy and gentle mobility work to calm sensitivity.' },
              { step: '03', title: 'Active Strengthening', desc: 'Progressive exercises built for your work, sport, and home environment.' },
              { step: '04', title: 'Long-Term Prevention', desc: 'Clear self-management tools and readiness checks to reduce recurrence.' },
            ].map((item) => (
              <div key={item.step} className="pt-5 border-t border-white/20">
                <p className="text-2xl font-bold text-[#FF8528] tabular-nums mb-3">{item.step}</p>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Meet Lead Physiotherapist */}
      {featuredTherapist && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[3/4] max-w-md mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#E7EEF7]">
                <SafeImage
                  src={featuredTherapist.imageUrl}
                  alt={featuredTherapist.name}
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={featuredTherapist.name}
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#EA5800] mb-2">Meet Our Specialist</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight mb-2">
                {featuredTherapist.name}
              </h2>
              <p className="text-sm text-[#475569] mb-5">
                {featuredTherapist.designation} · {featuredTherapist.qualification}
              </p>
              <p className="text-base text-[#334155] leading-relaxed mb-6">
                {featuredTherapist.biography}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E2E8F0] text-sm mb-8">
                <div>
                  <span className="text-[#64748B]">Experience</span>
                  <p className="font-semibold text-[#00285E] mt-0.5">{featuredTherapist.experience}</p>
                </div>
                <div>
                  <span className="text-[#64748B]">Consultation Timings</span>
                  <p className="font-semibold text-[#00285E] mt-0.5">{featuredTherapist.consultationTimings}</p>
                </div>
                <div>
                  <span className="text-[#64748B]">Focus Areas</span>
                  <p className="font-semibold text-[#00285E] mt-0.5">{featuredTherapist.specialization}</p>
                </div>
                <div>
                  <span className="text-[#64748B]">Languages</span>
                  <p className="font-semibold text-[#00285E] mt-0.5">{featuredTherapist.languages.join(', ')}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="px-5 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
                >
                  Book with {featuredTherapist.name.split(' ')[1] || 'Specialist'}
                </Link>
                <Link
                  to="/team"
                  className="px-5 py-3 rounded-lg border border-[#CBD5E1] text-[#00285E] hover:border-[#00285E] text-sm font-semibold transition-colors"
                >
                  View Full Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7. Verified Testimonials (never fabricated!) */}
      <section className="bg-[#F4F7FB] border-y border-[#E2E8F0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-semibold text-[#EA5800] mb-2">Patient Feedback</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight">
                Recovery stories from our clinic
              </h2>
            </div>
            <Link
              to="/testimonials"
              className="text-sm font-semibold text-[#00285E] hover:text-[#FF6B00] inline-flex items-center gap-1"
            >
              View testimonials <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-0.5 text-[#FF6B00] mb-4" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: Math.max(1, Math.min(5, item.rating)) }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#FF6B00]" />
                      ))}
                    </div>
                    <p className="text-sm text-[#334155] leading-relaxed mb-5">
                      “{item.content}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#F1F5F9]">
                    <p className="text-sm font-semibold text-[#00285E]">{item.patientName}</p>
                    {item.service && <p className="text-xs text-[#64748B]">{item.service}</p>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-semibold text-[#00285E] mb-1.5">
                  We publish verified patient reviews only
                </h3>
                <p className="text-sm text-[#475569] max-w-2xl">
                  To maintain clinical integrity, we never display placeholder or fabricated reviews. Once clinic administrators approve patient feedback in the dashboard, it appears here automatically.
                </p>
              </div>
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-lg border border-[#CBD5E1] hover:border-[#00285E] text-[#00285E] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                Share Your Feedback
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 8. Latest Blog Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#EA5800] mb-2">Patient Education</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00285E] tracking-tight">
              Guides & rehabilitation insights
            </h2>
          </div>
          <Link
            to="/blog"
            className="text-sm font-semibold text-[#00285E] hover:text-[#FF6B00] inline-flex items-center gap-1"
          >
            All articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {blogs.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.slug}`}
              className="group flex flex-col bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden hover:border-[#00285E]/40 transition-colors"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E7EEF7]">
                <SafeImage
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  fallbackLabel={post.category}
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs text-[#64748B] mb-2">
                    {post.category} <span aria-hidden="true">·</span> {post.readingTime}
                  </p>
                  <h3 className="text-lg font-bold text-[#00285E] group-hover:text-[#FF6B00] transition-colors mb-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                    {post.shortDescription}
                  </p>
                </div>
                <p className="text-xs font-medium text-[#64748B] mt-5 pt-4 border-t border-[#F1F5F9]">
                  {post.author} · {post.publishDate}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 9. FAQ Preview + Appointment CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#EA5800] mb-2">Common Questions</p>
            <h2 className="text-3xl font-bold text-[#00285E] tracking-tight mb-4">
              Helpful details before your first visit
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed mb-6">
              Have a specific question about post-surgical recovery, home physiotherapy coverage, or imaging reports?
            </p>
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00285E] hover:text-[#FF6B00]"
            >
              Browse all FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {faqs.slice(0, 4).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-base font-semibold text-[#00285E]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF6B00] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#475569] leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Strong Final Appointment CTA & Location */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-3xl overflow-hidden border border-[#E2E8F0] bg-[#00285E] text-white grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              {homepageContent.ctaHeadline}
            </h2>
            <p className="text-base text-white/80 max-w-xl mb-8">
              {homepageContent.ctaSubtext}
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                to="/book-appointment"
                className="px-6 py-3.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
              >
                Book an Appointment
              </Link>
              <Link
                to="/home-physiotherapy"
                className="px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-semibold transition-colors"
              >
                Request Home Visit
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 text-xs text-white/80">
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#FF8528] shrink-0 mt-0.5" />
                <span className="tabular-nums">{clinicSettings.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#FF8528] shrink-0 mt-0.5" />
                <span>{clinicSettings.workingHoursSummary}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF8528] shrink-0 mt-0.5" />
                <span>{clinicSettings.city}</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[260px] bg-[#E7EEF7]">
            <iframe
              title="Gautham Srinivas Physiotherapy Clinic Location Map"
              src={clinicSettings.mapsEmbedUrl}
              className="w-full h-full min-h-[260px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
};
