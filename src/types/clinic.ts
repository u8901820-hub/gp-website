export type StaffRole = 'SUPER_ADMIN' | 'ADMIN' | 'RECEPTIONIST' | 'THERAPIST';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled'
  | 'No Show';

export type EnquiryStatus = 'New' | 'Contacted' | 'Converted' | 'Archived';

export interface AdminUser {
  id: string;
  uid?: string;
  email: string;
  displayName: string;
  role: StaffRole;
  therapistId?: string;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  whoNeeds: string;
  treatmentApproach: string;
  benefits: string[];
  whatToExpect: string;
  sessionFrequency: string;
  imageUrl: string;
  active: boolean;
  featured?: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ConditionItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  howPhysioHelps: string;
  treatmentApproaches: string[];
  rehabilitationInfo: string;
  imageUrl: string;
  active: boolean;
  order: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TherapistItem {
  id: string;
  slug: string;
  name: string;
  designation: string;
  qualification: string;
  experience: string;
  specialization: string;
  biography: string;
  philosophy: string;
  languages: string[];
  areasOfExpertise: string[];
  consultationTimings: string;
  imageUrl: string;
  active: boolean;
  order: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AppointmentItem {
  id: string;
  appointmentCode: string;
  patientName: string;
  phone: string;
  email: string;
  age?: number;
  gender?: string;
  patientType: 'New Patient' | 'Existing Patient';
  serviceId: string;
  serviceName: string;
  therapistId: string;
  therapistName: string;
  reason?: string;
  date: string;
  time: string;
  slotKey: string;
  message?: string;
  notes?: string;
  consent: boolean;
  status: AppointmentStatus;
  visitType: 'Clinic Visit' | 'Home Visit';
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AppointmentSlotLock {
  id: string;
  date: string;
  time: string;
  therapistId: string;
  appointmentId?: string;
  status: 'Held' | 'Booked' | 'Blocked';
}

export interface EnquiryItem {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  notes?: string;
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  content: string;
  featuredImage: string;
  author: string;
  authorRole?: string;
  category: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  focusKeyword?: string;
  canonicalUrl?: string;
  publishDate: string;
  readingTime: string;
  status: 'Draft' | 'Published';
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface BlogCategory {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  rating: number;
  content: string;
  service?: string;
  photoUrl?: string;
  approved: boolean;
  published: boolean;
  createdAt?: unknown;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  order: number;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  active: boolean;
}

export interface PackageItem {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  sessions: string;
  validity: string;
  features: string[];
  active: boolean;
  order: number;
}

export interface HomeVisitArea {
  id: string;
  name: string;
  city: string;
  travelNote: string;
  active: boolean;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  type: 'image' | 'video';
  folder: string;
  createdAt?: unknown;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  channel?: 'In-App' | 'Email' | 'SMS' | 'WhatsApp';
  type: string;
  read: boolean;
  relatedId?: string;
  createdAt?: unknown;
}

export interface AuditLogItem {
  id: string;
  userEmail: string;
  userName?: string;
  action: string;
  module: string;
  recordId?: string;
  summary: string;
  createdAt?: unknown;
}

export interface ClinicSettings {
  clinicName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  workingHoursSummary: string;
  mapsEmbedUrl: string;
  mapsLink: string;
  logoUrl: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    youtube?: string;
    linkedin?: string;
  };
}

export interface BookingSettings {
  workingDays: number[]; // 0=Sun..6=Sat
  startHour: string; // "09:00"
  endHour: string; // "19:00"
  breakStart: string; // "13:00"
  breakEnd: string; // "14:00"
  slotDurationMinutes: number; // 45 or 60
  maxPerSlot: number;
  blockedDates: string[]; // ["YYYY-MM-DD"]
}

export interface HomepageContent {
  heroHeadline: string;
  heroSubheadline: string;
  heroEyebrow: string;
  introTitle: string;
  introBody: string;
  whyChooseTitle: string;
  whyChooseItems: { title: string; description: string }[];
  mission: string;
  vision: string;
  values: { title: string; description: string }[];
  stats: { value: string; label: string; context: string }[];
  ctaHeadline: string;
  ctaSubtext: string;
}

export interface LegalPageContent {
  title: string;
  lastUpdated: string;
  htmlContent: string;
}

export interface SeoSettings {
  siteTitle: string;
  metaDescription: string;
  canonicalBaseUrl: string;
  ogImage: string;
  keywords: string;
}
