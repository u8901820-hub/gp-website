import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Clock,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useClinicData } from '../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../data/seedData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/conditions', label: 'Conditions' },
  { to: '/team', label: 'Team' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { clinicSettings, services } = useClinicData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const logoSrc = clinicSettings.logoUrl || BRAND_ASSETS.logo;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#001D4A]">
      {/* Clean single-row top navigation bar matched to the logo */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:rounded-lg"
            aria-label={`${clinicSettings.clinicName} Home`}
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={logoSrc}
              alt={clinicSettings.clinicName}
              className="h-12 sm:h-14 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#334155]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-[#00285E] border-[#FF6B00] font-semibold'
                      : 'border-transparent hover:text-[#00285E] hover:border-[#00285E]/25'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book-appointment"
              className="px-4 sm:px-5 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              Book Appointment
            </Link>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-lg border border-[#E2E8F0] text-[#00285E] hover:bg-[#F4F7FB] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E2E8F0] bg-white">
            <nav aria-label="Mobile navigation" className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#F4F7FB] text-[#00285E] font-semibold'
                        : 'text-[#334155] hover:bg-[#F4F7FB]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-[#E2E8F0] grid grid-cols-2 gap-2 text-xs font-medium text-[#475569]">
                <Link
                  to="/home-physiotherapy"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg bg-[#F4F7FB] hover:text-[#00285E]"
                >
                  Home Visits
                </Link>
                <Link
                  to="/packages"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg bg-[#F4F7FB] hover:text-[#00285E]"
                >
                  Packages
                </Link>
                <Link
                  to="/gallery"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg bg-[#F4F7FB] hover:text-[#00285E]"
                >
                  Gallery
                </Link>
                <Link
                  to="/faq"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg bg-[#F4F7FB] hover:text-[#00285E]"
                >
                  FAQs
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer matching Deep Navy & Orange logo palette */}
      <footer className="bg-[#001D4A] text-white mt-20">
        {/* Subtle orange top bar echoing the logo spine curve */}
        <div className="h-1 bg-gradient-to-r from-[#00285E] via-[#FF6B00] to-[#00529B]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {/* Clinic Identity */}
            <div>
              <div className="inline-block bg-white rounded-xl px-3.5 py-2 mb-5">
                <img
                  src={logoSrc}
                  alt={clinicSettings.clinicName}
                  className="h-11 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-sm text-white/80 leading-relaxed max-w-xs mb-5">
                {clinicSettings.tagline} Evidence-based orthopedic physiotherapy, spine care, sports rehabilitation, and home-visit recovery support.
              </p>
              <Link
                to="/book-appointment"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold transition-colors"
              >
                Book Appointment
              </Link>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-[#FF8528] transition-colors">About the Clinic</Link></li>
                <li><Link to="/team" className="hover:text-[#FF8528] transition-colors">Our Therapists</Link></li>
                <li><Link to="/conditions" className="hover:text-[#FF8528] transition-colors">Conditions We Treat</Link></li>
                <li><Link to="/home-physiotherapy" className="hover:text-[#FF8528] transition-colors">Home Physiotherapy</Link></li>
                <li><Link to="/packages" className="hover:text-[#FF8528] transition-colors">Care Packages</Link></li>
                <li><Link to="/testimonials" className="hover:text-[#FF8528] transition-colors">Testimonials</Link></li>
                <li><Link to="/gallery" className="hover:text-[#FF8528] transition-colors">Clinic Gallery</Link></li>
                <li><Link to="/faq" className="hover:text-[#FF8528] transition-colors">Patient FAQs</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Core Services</h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                {services.slice(0, 6).map((svc) => (
                  <li key={svc.id}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="hover:text-[#FF8528] transition-colors"
                    >
                      {svc.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/services"
                    className="text-[#FF8528] hover:text-[#FFA35C] font-medium transition-colors"
                  >
                    View all services →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Visit & Contact</h3>
              <ul className="space-y-3.5 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FF8528] shrink-0 mt-0.5" />
                  <span>
                    {clinicSettings.address}
                    <br />
                    {clinicSettings.city}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#FF8528] shrink-0" />
                  <a href={`tel:${clinicSettings.phone}`} className="hover:text-white transition-colors tabular-nums">
                    {clinicSettings.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#FF8528] shrink-0" />
                  <a href={`mailto:${clinicSettings.email}`} className="hover:text-white transition-colors break-all">
                    {clinicSettings.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#FF8528] shrink-0 mt-0.5" />
                  <span>{clinicSettings.workingHoursSummary}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal Row */}
          <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
            <p>© {new Date().getFullYear()} {clinicSettings.clinicName}. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/medical-disclaimer" className="hover:text-white transition-colors">Medical Disclaimer</Link>
              <Link to="/cancellation-policy" className="hover:text-white transition-colors">Cancellation Policy</Link>
              <Link to="/admin/login" className="text-white/50 hover:text-[#FF8528] transition-colors">
                Staff Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
