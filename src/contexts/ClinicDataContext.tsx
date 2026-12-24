import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_BOOKING_SETTINGS,
  DEFAULT_CLINIC_SETTINGS,
  DEFAULT_HOMEPAGE_CONTENT,
  DEFAULT_LEGAL_PAGES,
  DEFAULT_SEO_SETTINGS,
  SEED_BLOG_CATEGORIES,
  SEED_BLOGS,
  SEED_CONDITIONS,
  SEED_FAQS,
  SEED_GALLERY,
  SEED_HOME_AREAS,
  SEED_PACKAGES,
  SEED_SERVICES,
  SEED_THERAPISTS,
} from '../data/seedData';
import {
  fetchActiveConditions,
  fetchActiveFaqs,
  fetchActiveHomeAreas,
  fetchActivePackages,
  fetchActiveServices,
  fetchActiveTherapists,
  fetchBlogCategories,
  fetchPublishedBlogs,
  fetchPublishedGallery,
  fetchPublishedTestimonials,
  fetchWebsiteContent,
} from '../services/clinicService';
import type {
  BlogCategory,
  BlogPost,
  BookingSettings,
  ClinicSettings,
  ConditionItem,
  FaqItem,
  GalleryItem,
  HomepageContent,
  HomeVisitArea,
  LegalPageContent,
  PackageItem,
  SeoSettings,
  ServiceItem,
  TestimonialItem,
  TherapistItem,
} from '../types/clinic';

interface ClinicDataValue {
  loading: boolean;
  isSeededInCloud: boolean;
  services: ServiceItem[];
  conditions: ConditionItem[];
  therapists: TherapistItem[];
  blogs: BlogPost[];
  blogCategories: BlogCategory[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  packages: PackageItem[];
  homeAreas: HomeVisitArea[];
  clinicSettings: ClinicSettings;
  bookingSettings: BookingSettings;
  seoSettings: SeoSettings;
  homepageContent: HomepageContent;
  legalPages: Record<string, LegalPageContent>;
  refreshPublicData: () => Promise<void>;
}

const ClinicDataContext = createContext<ClinicDataValue | null>(null);

export const ClinicDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isSeededInCloud, setIsSeededInCloud] = useState(false);

  const [services, setServices] = useState<ServiceItem[]>(SEED_SERVICES);
  const [conditions, setConditions] = useState<ConditionItem[]>(SEED_CONDITIONS);
  const [therapists, setTherapists] = useState<TherapistItem[]>(SEED_THERAPISTS);
  const [blogs, setBlogs] = useState<BlogPost[]>(SEED_BLOGS);
  const [blogCategories, setBlogCategories] = useState<BlogCategory[]>(SEED_BLOG_CATEGORIES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>(SEED_GALLERY);
  const [faqs, setFaqs] = useState<FaqItem[]>(SEED_FAQS);
  const [packages, setPackages] = useState<PackageItem[]>(SEED_PACKAGES);
  const [homeAreas, setHomeAreas] = useState<HomeVisitArea[]>(SEED_HOME_AREAS);
  const [clinicSettings, setClinicSettings] = useState<ClinicSettings>(DEFAULT_CLINIC_SETTINGS);
  const [bookingSettings, setBookingSettings] = useState<BookingSettings>(DEFAULT_BOOKING_SETTINGS);
  const [seoSettings, setSeoSettings] = useState<SeoSettings>(DEFAULT_SEO_SETTINGS);
  const [homepageContent, setHomepageContent] = useState<HomepageContent>(DEFAULT_HOMEPAGE_CONTENT);
  const [legalPages, setLegalPages] = useState<Record<string, LegalPageContent>>(DEFAULT_LEGAL_PAGES);

  const refreshPublicData = useCallback(async () => {
    try {
      const [
        svcs,
        conds,
        thps,
        blgs,
        cats,
        tests,
        gal,
        fq,
        pkgs,
        areas,
        cSet,
        bSet,
        sSet,
        hp,
        pPriv,
        pTerms,
        pDisc,
        pCancel,
      ] = await Promise.all([
        fetchActiveServices(),
        fetchActiveConditions(),
        fetchActiveTherapists(),
        fetchPublishedBlogs(),
        fetchBlogCategories(),
        fetchPublishedTestimonials(),
        fetchPublishedGallery(),
        fetchActiveFaqs(),
        fetchActivePackages(),
        fetchActiveHomeAreas(),
        fetchWebsiteContent<ClinicSettings>('clinic_settings'),
        fetchWebsiteContent<BookingSettings>('booking_settings'),
        fetchWebsiteContent<SeoSettings>('seo_settings'),
        fetchWebsiteContent<HomepageContent>('homepage'),
        fetchWebsiteContent<LegalPageContent>('legal_privacy'),
        fetchWebsiteContent<LegalPageContent>('legal_terms'),
        fetchWebsiteContent<LegalPageContent>('legal_disclaimer'),
        fetchWebsiteContent<LegalPageContent>('legal_cancellation'),
      ]);

      const cloudHasCatalog =
        svcs.length > 0 || conds.length > 0 || thps.length > 0 || Boolean(cSet);
      setIsSeededInCloud(cloudHasCatalog);

      if (svcs.length > 0) setServices(svcs);
      if (conds.length > 0) setConditions(conds);
      if (thps.length > 0) setTherapists(thps);
      if (blgs.length > 0) setBlogs(blgs);
      if (cats.length > 0) setBlogCategories(cats);
      setTestimonials(tests); // Never fabricate testimonials
      if (gal.length > 0) setGallery(gal);
      if (fq.length > 0) setFaqs(fq);
      if (pkgs.length > 0) setPackages(pkgs);
      if (areas.length > 0) setHomeAreas(areas);
      if (cSet) setClinicSettings({ ...DEFAULT_CLINIC_SETTINGS, ...cSet });
      if (bSet) setBookingSettings({ ...DEFAULT_BOOKING_SETTINGS, ...bSet });
      if (sSet) setSeoSettings({ ...DEFAULT_SEO_SETTINGS, ...sSet });
      if (hp) setHomepageContent({ ...DEFAULT_HOMEPAGE_CONTENT, ...hp });
      setLegalPages({
        legal_privacy: pPriv || DEFAULT_LEGAL_PAGES.legal_privacy,
        legal_terms: pTerms || DEFAULT_LEGAL_PAGES.legal_terms,
        legal_disclaimer: pDisc || DEFAULT_LEGAL_PAGES.legal_disclaimer,
        legal_cancellation: pCancel || DEFAULT_LEGAL_PAGES.legal_cancellation,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  return (
    <ClinicDataContext.Provider
      value={{
        loading,
        isSeededInCloud,
        services,
        conditions,
        therapists,
        blogs,
        blogCategories,
        testimonials,
        gallery,
        faqs,
        packages,
        homeAreas,
        clinicSettings,
        bookingSettings,
        seoSettings,
        homepageContent,
        legalPages,
        refreshPublicData,
      }}
    >
      {children}
    </ClinicDataContext.Provider>
  );
};

export function useClinicData(): ClinicDataValue {
  const ctx = useContext(ClinicDataContext);
  if (!ctx) throw new Error('useClinicData must be used inside ClinicDataProvider');
  return ctx;
}
