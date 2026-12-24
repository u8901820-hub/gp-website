import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { SafeImage } from '../components/SafeImage';
import { SeoHead } from '../components/SeoHead';

export const TeamPage: React.FC = () => {
  const { therapists, clinicSettings } = useClinicData();

  return (
    <>
      <SeoHead
        title={`Our Therapists | ${clinicSettings.clinicName}`}
        description="Meet our qualified physiotherapists specializing in orthopedic care, spine rehabilitation, sports recovery, and home physiotherapy."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Our Team</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight mb-4">
            Experienced clinicians dedicated to your recovery
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Every clinician focuses on attentive assessment, clear communication, and evidence-informed rehabilitation.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {therapists.map((t) => (
            <article
              key={t.id}
              className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/5] bg-[#E7EEF7] overflow-hidden">
                  <SafeImage
                    src={t.imageUrl}
                    alt={t.name}
                    className="w-full h-full object-cover object-top"
                    fallbackLabel={t.name}
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[#EA5800] mb-1">{t.designation}</p>
                  <h2 className="text-xl font-bold text-[#00285E] mb-1">{t.name}</h2>
                  <p className="text-xs text-[#64748B] mb-3">{t.qualification}</p>
                  <p className="text-sm text-[#475569] leading-relaxed line-clamp-3 mb-4">
                    {t.biography}
                  </p>
                  <p className="text-xs text-[#475569] flex items-start gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B00] shrink-0 mt-0.5" />
                    <span>{t.consultationTimings}</span>
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 flex items-center gap-3">
                <Link
                  to={`/team/${t.slug}`}
                  className="flex-1 text-center px-4 py-2.5 rounded-lg border border-[#CBD5E1] text-sm font-semibold text-[#00285E] hover:border-[#00285E] transition-colors"
                >
                  View Profile
                </Link>
                <Link
                  to={`/book-appointment?therapist=${encodeURIComponent(t.id)}`}
                  className="flex-1 text-center px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
                >
                  Book Slot
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export const TherapistDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { therapists, clinicSettings } = useClinicData();
  const t = therapists.find((item) => item.slug === slug);

  if (!t) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#00285E] mb-3">Profile not found</h1>
        <Link to="/team" className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">
          Back to Team
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${t.name} | ${clinicSettings.clinicName}`}
        description={`${t.designation} — ${t.qualification}. ${t.specialization}`}
        ogImage={t.imageUrl}
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/team" className="inline-flex items-center gap-1.5 text-sm text-[#475569] hover:text-[#00285E] mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to Team
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#E7EEF7]">
              <SafeImage src={t.imageUrl} alt={t.name} className="w-full h-full object-cover object-top" />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#EA5800] mb-1">{t.designation}</p>
              <h1 className="text-4xl font-bold text-[#00285E] mb-2">{t.name}</h1>
              <p className="text-sm text-[#64748B]">{t.qualification} · {t.experience}</p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#00285E] mb-2">About</h2>
              <p className="text-[#334155] leading-relaxed">{t.biography}</p>
            </div>

            {t.philosophy && (
              <div className="p-6 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0]">
                <h2 className="text-base font-bold text-[#00285E] mb-1.5">Treatment Philosophy</h2>
                <p className="text-sm text-[#334155] italic leading-relaxed">“{t.philosophy}”</p>
              </div>
            )}

            {t.areasOfExpertise?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-[#00285E] mb-3">Areas of Expertise</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#334155]">
                  {t.areasOfExpertise.map((area, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E2E8F0] text-sm">
              <div>
                <span className="text-[#64748B]">Consultation Timings</span>
                <p className="font-semibold text-[#00285E] mt-1">{t.consultationTimings}</p>
              </div>
              <div>
                <span className="text-[#64748B]">Languages Spoken</span>
                <p className="font-semibold text-[#00285E] mt-1">{t.languages?.join(', ')}</p>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to={`/book-appointment?therapist=${encodeURIComponent(t.id)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment with {t.name}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
