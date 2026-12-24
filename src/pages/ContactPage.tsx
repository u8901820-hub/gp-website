import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { submitEnquiry } from '../services/clinicService';
import { SeoHead } from '../components/SeoHead';

export const ContactPage: React.FC = () => {
  const { clinicSettings } = useClinicData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please fill in all required fields.');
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

    setSubmitting(true);
    try {
      await submitEnquiry({ name, phone, email, subject, message });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('We could not send your enquiry right now. Please try calling our clinic or try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={`Contact Us | ${clinicSettings.clinicName}`}
        description="Get in touch with Gautham Srinivas Physiotherapy for appointments, home physiotherapy visits, or treatment questions."
      />

      <section className="bg-[#F4F7FB] border-b border-[#E2E8F0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#EA5800] mb-2">Contact Us</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#00285E] tracking-tight mb-4">
            We are here to answer your questions
          </h1>
          <p className="text-base text-[#475569] max-w-2xl">
            Reach out by phone, WhatsApp, email, or the enquiry form below. Our front desk responds promptly during working hours.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6 bg-white">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-[#00285E]">Clinic Address</h2>
                  <p className="text-sm text-[#475569] mt-1">
                    {clinicSettings.address}<br />{clinicSettings.city}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-4 border-t border-[#F1F5F9]">
                <Phone className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-[#00285E]">Phone</h2>
                  <a href={`tel:${clinicSettings.phone}`} className="text-sm text-[#475569] hover:text-[#00285E] tabular-nums mt-1 inline-block">
                    {clinicSettings.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-4 border-t border-[#F1F5F9]">
                <MessageCircle className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-[#00285E]">WhatsApp</h2>
                  <a
                    href={`https://wa.me/${clinicSettings.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[#EA5800] hover:underline mt-1 inline-block font-medium"
                  >
                    Chat on WhatsApp →
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-4 border-t border-[#F1F5F9]">
                <Mail className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-[#00285E]">Email</h2>
                  <a href={`mailto:${clinicSettings.email}`} className="text-sm text-[#475569] hover:text-[#00285E] mt-1 inline-block break-all">
                    {clinicSettings.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-4 border-t border-[#F1F5F9]">
                <Clock className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-semibold text-[#00285E]">Working Hours</h2>
                  <p className="text-sm text-[#475569] mt-1">{clinicSettings.workingHoursSummary}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] h-64 bg-[#E7EEF7]">
              <iframe
                title="Clinic Map"
                src={clinicSettings.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 bg-white">
              <h2 className="text-2xl font-bold text-[#00285E] mb-2">Send an Enquiry</h2>
              <p className="text-sm text-[#64748B] mb-8">
                Every enquiry is saved securely to our clinic desk so our team can follow up promptly.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#00285E] mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-[#00285E] mb-2">Enquiry Received</h3>
                  <p className="text-sm text-[#475569] mb-6">
                    Thank you for reaching out. Our clinic staff will contact you shortly during working hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold hover:bg-[#EA5800]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {error && (
                    <div role="alert" className="p-3.5 rounded-lg bg-[#FFF4EC] border border-[#FF6B00]/40 text-sm text-[#9A3412]">
                      {error}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-name" className="block text-sm font-medium text-[#00285E] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="enq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-phone" className="block text-sm font-medium text-[#00285E] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="enq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                        placeholder="+91 98XXX XXXXX"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="enq-email" className="block text-sm font-medium text-[#00285E] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="enq-subject" className="block text-sm font-medium text-[#00285E] mb-1.5">
                        Subject *
                      </label>
                      <input
                        id="enq-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none"
                        placeholder="e.g., Home visit availability"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="enq-message" className="block text-sm font-medium text-[#00285E] mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="enq-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] text-sm focus:border-[#00285E] focus:outline-none resize-y"
                      placeholder="How can our clinic help you?"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-7 py-3 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
                  >
                    {submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
