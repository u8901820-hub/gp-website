import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../data/seedData';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const { homepageContent, therapists, clinicSettings } = useClinicData();

  return (
    <>
      <SeoHead
        title={`About Us | ${clinicSettings.clinicName}`}
        description="Learn about our mission, vision, values, treatment philosophy, facilities, and physiotherapy team."
      />

      {/* Page Header */}
      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-3">About the Clinic</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight max-w-3xl mb-5">
            Dedicated to clear diagnosis, ethical care, and lasting recovery.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
            {homepageContent.introBody}
          </p>
        </div>
      </section>

      {/* Clinic Interior Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="aspect-[16/7] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#E7EEF7]">
          <SafeImage
            src={BRAND_ASSETS.interior}
            alt="Gautham Srinivas Physiotherapy treatment suites and rehabilitation gym"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#00285E] text-white rounded-2xl p-8 sm:p-10">
            <p className="text-sm font-semibold text-[#FF8528] mb-3">Our Mission</p>
            <p className="text-lg sm:text-xl leading-relaxed font-medium">
              {homepageContent.mission}
            </p>
          </div>
          <div className="bg-[#F4F7FB] border border-[#E2E8F0] rounded-2xl p-8 sm:p-10">
            <p className="text-sm font-semibold text-[#EA5800] mb-3">Our Vision</p>
            <p className="text-lg sm:text-xl leading-relaxed font-medium text-[#00285E]">
              {homepageContent.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F4F7FB] border-y border-[#E2E8F0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#00285E] mb-10">Our Clinical Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {homepageContent.values.map((val, idx) => (
              <div key={idx} className="pt-5 border-t border-[#CBD5E1]">
                <p className="text-sm font-semibold text-[#FF6B00] tabular-nums mb-2">0{idx + 1}</p>
                <h3 className="text-lg font-bold text-[#00285E] mb-2">{val.title}</h3>
                <p className="text-sm text-[#475569] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Standards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-3xl font-bold text-[#00285E] mb-4">
              Thoughtfully equipped facilities for every stage of rehab
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
              We balance calm, private treatment suites for manual therapy with an open active rehabilitation floor where you safely practice strength, balance, and return-to-sport drills.
            </p>
            <ul className="space-y-3 text-sm text-[#334155]">
              {[
                'Private orthopedic & spine manual therapy bays',
                'Open active strengthening, resistance, and gait zone',
                'Sanitized treatment plinths and modern modality support',
                'Step-free ground-floor clinic entry for seniors',
              ].map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SafeImage src={BRAND_ASSETS.orthopedic} alt="Manual therapy room" className="w-full h-full object-cover" />
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2E8F0]">
              <SafeImage src={BRAND_ASSETS.sports} alt="Sports rehab studio" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview + CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-[#F4F7FB] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00285E] mb-2">
              Meet our qualified physiotherapy team
            </h2>
            <p className="text-sm text-[#475569]">
              Led by {therapists[0]?.name || 'Dr. Gautham Srinivas'} and dedicated rehabilitation specialists.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/team"
              className="px-5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#00285E] text-[#00285E] text-sm font-semibold inline-flex items-center gap-1.5"
            >
              Our Team <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/book-appointment"
              className="px-5 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold"
            >
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
