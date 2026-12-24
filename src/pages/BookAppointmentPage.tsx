import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Home, Building2 } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import {
  bookAppointment,
  fetchBookedSlotsForDate,
} from '../services/clinicService';
import { SeoHead } from '../components/SeoHead';

function generateTimeSlots(
  startHour: string,
  endHour: string,
  breakStart: string,
  breakEnd: string,
  durationMin: number
): string[] {
  const toMin = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  };
  const fmt = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  const slots: string[] = [];
  const start = toMin(startHour);
  const end = toMin(endHour);
  const bStart = toMin(breakStart);
  const bEnd = toMin(breakEnd);
  const step = Math.max(15, durationMin || 45);

  for (let cur = start; cur + step <= end; cur += step) {
    const overlapsBreak = cur < bEnd && cur + step > bStart;
    if (!overlapsBreak) slots.push(fmt(cur));
  }
  return slots;
}

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const BookAppointmentPage: React.FC = () => {
  const [params] = useSearchParams();
  const { services, therapists, bookingSettings, clinicSettings } = useClinicData();

  const [visitType, setVisitType] = useState<'Clinic Visit' | 'Home Visit'>(
    params.get('type') === 'home' ? 'Home Visit' : 'Clinic Visit'
  );
  const [serviceId, setServiceId] = useState(params.get('service') || services[0]?.id || '');
  const [therapistId, setTherapistId] = useState(params.get('therapist') || therapists[0]?.id || '');
  const [date, setDate] = useState(getTodayIso());
  const [selectedTime, setSelectedTime] = useState('');
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Prefer not to say');
  const [patientType, setPatientType] = useState<'New Patient' | 'Existing Patient'>('New Patient');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{
    appointmentCode: string;
    serviceName: string;
    therapistName: string;
    date: string;
    time: string;
    visitType: string;
  } | null>(null);

  useEffect(() => {
    if (!serviceId && services[0]) setServiceId(services[0].id);
  }, [services, serviceId]);

  useEffect(() => {
    if (!therapistId && therapists[0]) setTherapistId(therapists[0].id);
  }, [therapists, therapistId]);

  const allSlots = useMemo(
    () =>
      generateTimeSlots(
        bookingSettings.startHour,
        bookingSettings.endHour,
        bookingSettings.breakStart,
        bookingSettings.breakEnd,
        bookingSettings.slotDurationMinutes
      ),
    [bookingSettings]
  );

  const isDateClosed = useMemo(() => {
    if (!date) return false;
    if (bookingSettings.blockedDates?.includes(date)) return true;
    const dow = new Date(`${date}T12:00:00`).getDay();
    return !bookingSettings.workingDays.includes(dow);
  }, [date, bookingSettings]);

  // Fetch locked slots live from Firestore whenever date or therapist changes
  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!date || !therapistId) return;
      setLoadingSlots(true);
      setSelectedTime('');
      try {
        const locks = await fetchBookedSlotsForDate(date, therapistId);
        if (!cancelled) setBookedTimes(locks.map((l) => l.time));
      } finally {
        if (!cancelled) setLoadingSlots(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [date, therapistId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const service = services.find((s) => s.id === serviceId);
    const therapist = therapists.find((t) => t.id === therapistId);

    if (!service || !therapist) {
      setError('Please select both a service and preferred therapist.');
      return;
    }
    if (!date || date < getTodayIso()) {
      setError('Please choose today or a future date.');
      return;
    }
    if (isDateClosed) {
      setError('The clinic is closed on the selected date. Please pick another day.');
      return;
    }
    if (!selectedTime) {
      setError('Please select an available time slot.');
      return;
    }
    if (!patientName.trim() || !phone.trim() || !email.trim()) {
      setError('Please enter your full name, phone number, and email address.');
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent to store booking details for clinic scheduling.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await bookAppointment({
        patientName,
        phone,
        email,
        age: age ? Number(age) : undefined,
        gender,
        patientType,
        serviceId: service.id,
        serviceName: service.title,
        therapistId: therapist.id,
        therapistName: therapist.name,
        reason,
        date,
        time: selectedTime,
        message,
        visitType,
        consent: true,
      });

      setConfirmed({
        appointmentCode: result.appointmentCode,
        serviceName: service.title,
        therapistName: therapist.name,
        date,
        time: selectedTime,
        visitType,
      });
    } catch (err) {
      if (err instanceof Error && err.message === 'SLOT_TAKEN') {
        setError('That time slot was just reserved. Please select another available time.');
        const locks = await fetchBookedSlotsForDate(date, therapistId);
        setBookedTimes(locks.map((l) => l.time));
        setSelectedTime('');
      } else {
        setError('Your appointment could not be submitted right now. Please try again or call our clinic.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmed) {
    return (
      <>
        <SeoHead
          title={`Appointment Requested | ${clinicSettings.clinicName}`}
          description="Your physiotherapy appointment request has been recorded."
        />
        <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
          <div className="bg-white border border-[#E2E8F0] rounded-3xl p-8 sm:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-[#FFF4EC] flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-9 h-9 text-[#FF6B00]" />
            </div>
            <p className="text-sm font-semibold text-[#EA5800] mb-2">Appointment Request Received</p>
            <h1 className="text-3xl font-bold text-[#00285E] mb-3">
              Thank you — your slot is reserved!
            </h1>
            <p className="text-sm text-[#475569] mb-8">
              Our clinic team has been notified and will confirm your appointment shortly. Please save your reference ID below.
            </p>
            <div className="bg-[#F4F7FB] border border-[#E2E8F0] rounded-2xl p-6 text-left space-y-3 text-sm mb-8">
              <div className="flex justify-between gap-4 pb-3 border-b border-[#E2E8F0]">
                <span className="text-[#64748B]">Appointment ID</span>
                <span className="font-mono font-bold text-[#00285E] tabular-nums">
                  {confirmed.appointmentCode}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Visit Type</span>
                <span className="font-semibold text-[#00285E]">{confirmed.visitType}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Service</span>
                <span className="font-semibold text-[#00285E]">{confirmed.serviceName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Therapist</span>
                <span className="font-semibold text-[#00285E]">{confirmed.therapistName}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#64748B]">Date & Time</span>
                <span className="font-semibold text-[#00285E] tabular-nums">
                  {confirmed.date} · {confirmed.time}
                </span>
              </div>
              <div className="flex justify-between gap-4 pt-3 border-t border-[#E2E8F0]">
                <span className="text-[#64748B]">Status</span>
                <span className="font-semibold text-[#EA5800]">Pending Clinic Confirmation</span>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="px-5 py-2.5 rounded-lg bg-[#00285E] hover:bg-[#0A3C7D] text-white text-sm font-semibold"
              >
                Return Home
              </Link>
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="px-5 py-2.5 rounded-lg border border-[#CBD5E1] text-[#00285E] text-sm font-semibold hover:border-[#00285E]"
              >
                Book Another Visit
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={`Book an Appointment | ${clinicSettings.clinicName}`}
        description="Reserve your clinic or home physiotherapy appointment online with real-time slot availability and instant reference ID."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Online Booking</p>
          <h1 className="text-4xl font-bold text-[#00285E] tracking-tight mb-3">
            Book your physiotherapy appointment
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Live slot availability syncs directly with our clinic calendar to prevent double bookings.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#E2E8F0] rounded-3xl p-6 sm:p-10 space-y-10"
        >
          {error && (
            <div role="alert" className="p-4 rounded-xl bg-[#FFF4EC] border border-[#FF6B00]/40 text-sm text-[#9A3412]">
              {error}
            </div>
          )}

          {/* Step 1: Visit Type & Clinical Selection */}
          <div>
            <h2 className="text-lg font-bold text-[#00285E] mb-4">
              01. Choose Visit Type, Service & Therapist
            </h2>
            <div className="grid grid-cols-2 gap-3 max-w-md mb-6">
              {(['Clinic Visit', 'Home Visit'] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setVisitType(type)}
                  className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-semibold transition-colors ${
                    visitType === type
                      ? 'border-[#00285E] bg-[#00285E] text-white'
                      : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#00285E]'
                  }`}
                >
                  {type === 'Clinic Visit' ? <Building2 className="w-4 h-4" /> : <Home className="w-4 h-4" />}
                  {type}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="bk-service" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Service *
                </label>
                <select
                  id="bk-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm bg-white focus:border-[#00285E] focus:outline-none"
                >
                  {services.map((s) => (
                    <option key={s.id} value={s.id}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="bk-therapist" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Preferred Therapist *
                </label>
                <select
                  id="bk-therapist"
                  value={therapistId}
                  onChange={(e) => setTherapistId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm bg-white focus:border-[#00285E] focus:outline-none"
                >
                  {therapists.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.designation})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Date & Dynamic Slot Picker */}
          <div className="pt-8 border-t border-[#E2E8F0]">
            <h2 className="text-lg font-bold text-[#00285E] mb-4">
              02. Select Date & Available Time Slot
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4">
                <label htmlFor="bk-date" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Preferred Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="bk-date"
                    type="date"
                    min={getTodayIso()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none tabular-nums"
                  />
                </div>
                <p className="text-xs text-[#64748B] mt-2">
                  Slot duration: {bookingSettings.slotDurationMinutes} min. Break: {bookingSettings.breakStart}–{bookingSettings.breakEnd}.
                </p>
              </div>

              <div className="lg:col-span-8">
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#00285E] mb-2">
                  <Clock className="w-4 h-4 text-[#FF6B00]" />
                  Available Times *
                </span>
                {isDateClosed ? (
                  <div className="p-5 rounded-xl bg-[#F4F7FB] border border-[#E2E8F0] text-sm text-[#475569]">
                    Clinic is closed on this date. Please select another working day.
                  </div>
                ) : loadingSlots ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {Array.from({ length: 8 }).map((_, i) => (
                      <div key={i} className="h-10 rounded-lg bg-[#F1F5F9] animate-pulse" />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                    {allSlots.map((slot) => {
                      const isBooked = bookedTimes.includes(slot);
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isBooked}
                          onClick={() => setSelectedTime(slot)}
                          className={`px-3 py-2.5 rounded-lg border text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                            isBooked
                              ? 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] line-through cursor-not-allowed'
                              : isSelected
                                ? 'bg-[#FF6B00] border-[#FF6B00] text-white'
                                : 'bg-white border-[#CBD5E1] text-[#00285E] hover:border-[#00285E]'
                          }`}
                        >
                          {slot} {isBooked ? '(Booked)' : ''}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Step 3: Patient Details */}
          <div className="pt-8 border-t border-[#E2E8F0] space-y-5">
            <h2 className="text-lg font-bold text-[#00285E]">03. Patient Details</h2>

            <div className="flex flex-wrap gap-3">
              {(['New Patient', 'Existing Patient'] as const).map((pt) => (
                <button
                  key={pt}
                  type="button"
                  onClick={() => setPatientType(pt)}
                  className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                    patientType === pt
                      ? 'bg-[#00285E] border-[#00285E] text-white'
                      : 'bg-white border-[#CBD5E1] text-[#334155]'
                  }`}
                >
                  {pt}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              <div>
                <label htmlFor="bk-name" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                  placeholder="Patient full name"
                />
              </div>
              <div>
                <label htmlFor="bk-phone" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Phone Number *
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                  placeholder="+91 98XXX XXXXX"
                />
              </div>
              <div>
                <label htmlFor="bk-email" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="bk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="bk-age" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Age
                </label>
                <input
                  id="bk-age"
                  type="number"
                  min={0}
                  max={120}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none tabular-nums"
                  placeholder="Years"
                />
              </div>
              <div>
                <label htmlFor="bk-gender" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Gender
                </label>
                <select
                  id="bk-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm bg-white focus:border-[#00285E] focus:outline-none"
                >
                  <option>Prefer not to say</option>
                  <option>Female</option>
                  <option>Male</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="bk-reason" className="block text-sm font-medium text-[#00285E] mb-1.5">
                  Reason for Visit
                </label>
                <input
                  id="bk-reason"
                  type="text"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                  placeholder="e.g., Lower back stiffness"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bk-msg" className="block text-sm font-medium text-[#00285E] mb-1.5">
                Additional Notes (optional)
              </label>
              <textarea
                id="bk-msg"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none resize-y"
                placeholder="Share helpful details such as recent surgery date, home visit landmark, or preferred contact window."
              />
            </div>

            <label className="flex items-start gap-3 text-sm text-[#334155] cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#FF6B00] rounded"
              />
              <span>
                I consent to {clinicSettings.clinicName} storing my booking details solely for appointment scheduling and care coordination in accordance with the{' '}
                <Link to="/privacy-policy" className="text-[#EA5800] underline">
                  Privacy Policy
                </Link>.
              </span>
            </label>
          </div>

          <div className="pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#64748B]">
              No online payment required now. Pay comfortably at the clinic or after your session.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="px-8 py-3.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] disabled:opacity-60 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              {submitting ? 'Confirming Slot...' : 'Confirm Appointment Request'}
            </button>
          </div>
        </form>
      </section>
    </>
  );
};
