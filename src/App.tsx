import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ClinicDataProvider } from './contexts/ClinicDataContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PublicLayout } from './components/PublicLayout';
import { testConnection } from './firebase';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServiceDetailPage, ServicesPage } from './pages/ServicesPage';
import { ConditionDetailPage, ConditionsPage } from './pages/ConditionsPage';
import { TeamPage, TherapistDetailPage } from './pages/TeamPage';
import { BlogDetailPage, BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import {
  FaqPage,
  GalleryPage,
  HomePhysioPage,
  LegalPage,
  PackagesPage,
  TestimonialsPage,
} from './pages/MorePublicPages';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export default function App() {
  useEffect(() => {
    testConnection();
  }, []);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <ClinicDataProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Admin Routes (Isolated layout) */}
              <Route path="/admin/login" element={<AdminLoginPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

              {/* Public Clinic Routes */}
              <Route
                path="/*"
                element={
                  <PublicLayout>
                    <Routes>
                      <Route path="/" element={<HomePage />} />
                      <Route path="/about" element={<AboutPage />} />
                      <Route path="/services" element={<ServicesPage />} />
                      <Route path="/services/:slug" element={<ServiceDetailPage />} />
                      <Route path="/conditions" element={<ConditionsPage />} />
                      <Route path="/conditions/:slug" element={<ConditionDetailPage />} />
                      <Route path="/team" element={<TeamPage />} />
                      <Route path="/team/:slug" element={<TherapistDetailPage />} />
                      <Route path="/blog" element={<BlogPage />} />
                      <Route path="/blog/:slug" element={<BlogDetailPage />} />
                      <Route path="/testimonials" element={<TestimonialsPage />} />
                      <Route path="/gallery" element={<GalleryPage />} />
                      <Route path="/faq" element={<FaqPage />} />
                      <Route path="/packages" element={<PackagesPage />} />
                      <Route path="/home-physiotherapy" element={<HomePhysioPage />} />
                      <Route path="/contact" element={<ContactPage />} />
                      <Route path="/book-appointment" element={<BookAppointmentPage />} />
                      <Route path="/privacy-policy" element={<LegalPage pageKey="legal_privacy" />} />
                      <Route path="/terms-and-conditions" element={<LegalPage pageKey="legal_terms" />} />
                      <Route path="/medical-disclaimer" element={<LegalPage pageKey="legal_disclaimer" />} />
                      <Route path="/cancellation-policy" element={<LegalPage pageKey="legal_cancellation" />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </PublicLayout>
                }
              />
            </Routes>
          </BrowserRouter>
        </ClinicDataProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
