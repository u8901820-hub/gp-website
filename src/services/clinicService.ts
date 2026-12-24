import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../firebase';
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
import type {
  AdminUser,
  AppointmentItem,
  AppointmentSlotLock,
  AppointmentStatus,
  AuditLogItem,
  BlogCategory,
  BlogPost,
  BookingSettings,
  ClinicSettings,
  ConditionItem,
  EnquiryItem,
  EnquiryStatus,
  FaqItem,
  GalleryItem,
  HomepageContent,
  HomeVisitArea,
  LegalPageContent,
  MediaAsset,
  NotificationItem,
  PackageItem,
  SeoSettings,
  ServiceItem,
  StaffRole,
  TestimonialItem,
  TherapistItem,
} from '../types/clinic';

export function buildSlotKey(date: string, time: string, therapistId: string): string {
  const safeTime = time.replace(/[^a-zA-Z0-9]/g, '');
  const safeDate = date.replace(/[^0-9]/g, '');
  const safeTherapist = therapistId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 60);
  return `${safeDate}_${safeTime}_${safeTherapist}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 120);
}

export function generateAppointmentCode(): string {
  const year = new Date().getFullYear();
  const suffix = Math.floor(10000 + Math.random() * 89999);
  return `PHY-${year}-${suffix}`;
}

export function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}

// ---------- Audit Log ----------
export async function logAudit(
  userEmail: string,
  action: string,
  moduleName: string,
  summary: string,
  recordId = '',
  userName = ''
): Promise<void> {
  const id = makeDocId('log');
  try {
    await setDoc(doc(db, 'audit_logs', id), {
      userEmail: userEmail.slice(0, 180),
      userName: userName.slice(0, 120),
      action: action.slice(0, 120),
      module: moduleName.slice(0, 80),
      recordId: recordId.slice(0, 128),
      summary: summary.slice(0, 400),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.warn('Audit log skipped:', error);
  }
}

// ---------- Public Content Reads ----------
export async function fetchPublicCollection<T>(colName: string, maxRows = 100): Promise<T[]> {
  try {
    const q = query(collection(db, colName), limit(maxRows));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as T));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colName);
  }
}

export async function fetchActiveServices(): Promise<ServiceItem[]> {
  try {
    const q = query(collection(db, 'services'), where('active', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as ServiceItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchActiveConditions(): Promise<ConditionItem[]> {
  try {
    const q = query(collection(db, 'conditions'), where('active', '==', true), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as ConditionItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchActiveTherapists(): Promise<TherapistItem[]> {
  try {
    const q = query(collection(db, 'therapists'), where('active', '==', true), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as TherapistItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchPublishedBlogs(): Promise<BlogPost[]> {
  try {
    const q = query(collection(db, 'blogs'), where('status', '==', 'Published'), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as BlogPost))
      .sort((a, b) => (b.publishDate || '').localeCompare(a.publishDate || ''));
  } catch {
    return [];
  }
}

export async function fetchBlogCategories(): Promise<BlogCategory[]> {
  try {
    const snap = await getDocs(query(collection(db, 'blog_categories'), limit(30)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as BlogCategory));
  } catch {
    return [];
  }
}

export async function fetchPublishedTestimonials(): Promise<TestimonialItem[]> {
  try {
    const q = query(
      collection(db, 'testimonials'),
      where('approved', '==', true),
      where('published', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as TestimonialItem));
  } catch {
    return [];
  }
}

export async function fetchPublishedGallery(): Promise<GalleryItem[]> {
  try {
    const q = query(collection(db, 'gallery'), where('published', '==', true), limit(80));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as GalleryItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchActiveFaqs(): Promise<FaqItem[]> {
  try {
    const q = query(collection(db, 'faqs'), where('active', '==', true), limit(60));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as FaqItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchActivePackages(): Promise<PackageItem[]> {
  try {
    const q = query(collection(db, 'packages'), where('active', '==', true), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => ({ id: d.id, ...(d.data() as object) } as PackageItem))
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch {
    return [];
  }
}

export async function fetchActiveHomeAreas(): Promise<HomeVisitArea[]> {
  try {
    const q = query(collection(db, 'home_visit_areas'), where('active', '==', true), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as HomeVisitArea));
  } catch {
    return [];
  }
}

export async function fetchWebsiteContent<T>(docId: string): Promise<T | null> {
  try {
    const snap = await getDoc(doc(db, 'website_content', docId));
    if (!snap.exists()) return null;
    const raw = snap.data() as { data?: T };
    return raw.data ?? null;
  } catch {
    return null;
  }
}

export async function saveWebsiteContent<T>(
  docId: string,
  data: T,
  adminEmail: string
): Promise<void> {
  try {
    await setDoc(doc(db, 'website_content', docId), {
      sectionKey: docId,
      data,
      updatedAt: serverTimestamp(),
    });
    await logAudit(adminEmail, 'Updated', 'Website Content', `Updated section ${docId}`, docId);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `website_content/${docId}`);
  }
}

// ---------- Slot Availability & Double-Booking Prevention ----------
export async function fetchBookedSlotsForDate(
  date: string,
  therapistId: string
): Promise<AppointmentSlotLock[]> {
  try {
    const q = query(
      collection(db, 'appointment_slots'),
      where('date', '==', date),
      where('therapistId', '==', therapistId),
      limit(60)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as AppointmentSlotLock));
  } catch {
    return [];
  }
}

export async function bookAppointment(payload: {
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
  message?: string;
  visitType: 'Clinic Visit' | 'Home Visit';
  consent: boolean;
}): Promise<{ id: string; appointmentCode: string }> {
  const id = makeDocId('apt');
  const appointmentCode = generateAppointmentCode();
  const slotKey = buildSlotKey(payload.date, payload.time, payload.therapistId);

  // Check if slot is already reserved before running batch
  const existingLock = await getDoc(doc(db, 'appointment_slots', slotKey));
  if (existingLock.exists()) {
    throw new Error('SLOT_TAKEN');
  }

  const batch = writeBatch(db);
  const aptRef = doc(db, 'appointments', id);
  const lockRef = doc(db, 'appointment_slots', slotKey);
  const notifRef = doc(db, 'notifications', makeDocId('notif'));

  batch.set(aptRef, {
    appointmentCode,
    patientName: payload.patientName.trim().slice(0, 120),
    phone: payload.phone.trim().slice(0, 30),
    email: payload.email.trim().slice(0, 180),
    ...(payload.age !== undefined && !Number.isNaN(payload.age) ? { age: Number(payload.age) } : {}),
    gender: (payload.gender || '').slice(0, 30),
    patientType: payload.patientType,
    serviceId: payload.serviceId.slice(0, 128),
    serviceName: payload.serviceName.slice(0, 160),
    therapistId: payload.therapistId.slice(0, 128),
    therapistName: payload.therapistName.slice(0, 140),
    reason: (payload.reason || '').slice(0, 800),
    date: payload.date.slice(0, 20),
    time: payload.time.slice(0, 20),
    slotKey,
    message: (payload.message || '').slice(0, 1500),
    notes: '',
    consent: true,
    status: 'Pending',
    visitType: payload.visitType,
    isDemo: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.set(lockRef, {
    date: payload.date.slice(0, 20),
    time: payload.time.slice(0, 20),
    therapistId: payload.therapistId.slice(0, 128),
    appointmentId: id,
    status: 'Booked',
    createdAt: serverTimestamp(),
  });

  batch.set(notifRef, {
    title: `New Appointment ${appointmentCode}`,
    message: `${payload.patientName.trim()} requested ${payload.serviceName} on ${payload.date} at ${payload.time}.`,
    channel: 'In-App',
    type: 'appointment_created',
    read: false,
    relatedId: id,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return { id, appointmentCode };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `appointments/${id}`);
  }
}

export async function submitEnquiry(payload: {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}): Promise<string> {
  const id = makeDocId('enq');
  const batch = writeBatch(db);
  batch.set(doc(db, 'enquiries', id), {
    name: payload.name.trim().slice(0, 120),
    phone: payload.phone.trim().slice(0, 30),
    email: payload.email.trim().slice(0, 180),
    subject: payload.subject.trim().slice(0, 200),
    message: payload.message.trim().slice(0, 3000),
    status: 'New',
    notes: '',
    isDemo: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'notifications', makeDocId('notif')), {
    title: `New Enquiry: ${payload.subject.trim().slice(0, 80)}`,
    message: `Message from ${payload.name.trim()} (${payload.phone.trim()}).`,
    channel: 'In-App',
    type: 'enquiry_created',
    read: false,
    relatedId: id,
    createdAt: serverTimestamp(),
  });
  try {
    await batch.commit();
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `enquiries/${id}`);
  }
}

// ---------- Admin CRUD Operations ----------
export async function upsertDocument<T extends { id: string }>(
  colName: string,
  item: T,
  adminEmail: string,
  moduleLabel: string
): Promise<void> {
  const { id, ...rest } = item;
  const docId = id && /^[a-zA-Z0-9_-]+$/.test(id) ? id : makeDocId(colName.slice(0, 3));
  try {
    await setDoc(doc(db, colName, docId), {
      ...rest,
      updatedAt: serverTimestamp(),
      createdAt: (rest as { createdAt?: unknown }).createdAt ?? serverTimestamp(),
    });
    await logAudit(adminEmail, 'Saved', moduleLabel, `Saved record ${docId}`, docId);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${colName}/${docId}`);
  }
}

export async function removeDocument(
  colName: string,
  docId: string,
  adminEmail: string,
  moduleLabel: string
): Promise<void> {
  try {
    await deleteDoc(doc(db, colName, docId));
    await logAudit(adminEmail, 'Deleted', moduleLabel, `Deleted record ${docId}`, docId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${docId}`);
  }
}

export async function updateAppointmentStatus(
  apt: AppointmentItem,
  status: AppointmentStatus,
  adminEmail: string,
  notes?: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'appointments', apt.id), {
      status,
      ...(notes !== undefined ? { notes: notes.slice(0, 2000) } : {}),
      updatedAt: serverTimestamp(),
    });
    // Release slot lock automatically when cancelled
    if (status === 'Cancelled' && apt.slotKey) {
      await deleteDoc(doc(db, 'appointment_slots', apt.slotKey)).catch(() => undefined);
    }
    await logAudit(
      adminEmail,
      `Status → ${status}`,
      'Appointments',
      `${apt.appointmentCode} (${apt.patientName}) marked ${status}`,
      apt.id
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `appointments/${apt.id}`);
  }
}

export async function rescheduleAppointment(
  apt: AppointmentItem,
  newDate: string,
  newTime: string,
  newTherapistId: string,
  newTherapistName: string,
  adminEmail: string
): Promise<void> {
  const newSlotKey = buildSlotKey(newDate, newTime, newTherapistId);
  try {
    const batch = writeBatch(db);
    if (apt.slotKey && apt.slotKey !== newSlotKey) {
      batch.delete(doc(db, 'appointment_slots', apt.slotKey));
    }
    batch.set(doc(db, 'appointment_slots', newSlotKey), {
      date: newDate,
      time: newTime,
      therapistId: newTherapistId,
      appointmentId: apt.id,
      status: 'Booked',
      createdAt: serverTimestamp(),
    });
    batch.update(doc(db, 'appointments', apt.id), {
      date: newDate,
      time: newTime,
      therapistId: newTherapistId,
      therapistName: newTherapistName,
      slotKey: newSlotKey,
      status: 'Rescheduled',
      updatedAt: serverTimestamp(),
    });
    await batch.commit();
    await logAudit(
      adminEmail,
      'Rescheduled',
      'Appointments',
      `${apt.appointmentCode} moved to ${newDate} ${newTime}`,
      apt.id
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `appointments/${apt.id}`);
  }
}

export async function deleteAppointmentAndUnlock(
  apt: AppointmentItem,
  adminEmail: string
): Promise<void> {
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, 'appointments', apt.id));
    if (apt.slotKey) {
      batch.delete(doc(db, 'appointment_slots', apt.slotKey));
    }
    await batch.commit();
    await logAudit(
      adminEmail,
      'Deleted',
      'Appointments',
      `Deleted ${apt.appointmentCode} (${apt.patientName})`,
      apt.id
    );
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `appointments/${apt.id}`);
  }
}

export async function updateEnquiryStatus(
  enq: EnquiryItem,
  status: EnquiryStatus,
  adminEmail: string,
  notes?: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'enquiries', enq.id), {
      status,
      ...(notes !== undefined ? { notes: notes.slice(0, 2000) } : {}),
      updatedAt: serverTimestamp(),
    });
    await logAudit(adminEmail, `Status → ${status}`, 'Enquiries', `Enquiry from ${enq.name} marked ${status}`, enq.id);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `enquiries/${enq.id}`);
  }
}

export async function fetchAdminList(): Promise<AdminUser[]> {
  try {
    const snap = await getDocs(query(collection(db, 'admins'), limit(50)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as AdminUser));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function saveAdminUser(
  uid: string,
  email: string,
  displayName: string,
  role: StaffRole,
  active: boolean,
  adminEmail: string,
  therapistId = ''
): Promise<void> {
  const safeId = uid.replace(/[^a-zA-Z0-9_-]/g, '');
  try {
    await setDoc(doc(db, 'admins', safeId), {
      uid: safeId,
      email: email.trim(),
      displayName: displayName.trim(),
      role,
      therapistId,
      active,
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    });
    await logAudit(adminEmail, 'Updated Role', 'Users & Roles', `Set ${email} as ${role}`, safeId);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `admins/${safeId}`);
  }
}

export async function fetchNotifications(): Promise<NotificationItem[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'notifications'), orderBy('createdAt', 'desc'), limit(40))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as NotificationItem));
  } catch {
    return [];
  }
}

export async function markNotificationRead(id: string): Promise<void> {
  await updateDoc(doc(db, 'notifications', id), { read: true }).catch(() => undefined);
}

export async function fetchAuditLogs(): Promise<AuditLogItem[]> {
  try {
    const snap = await getDocs(
      query(collection(db, 'audit_logs'), orderBy('createdAt', 'desc'), limit(60))
    );
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as AuditLogItem));
  } catch {
    return [];
  }
}

export async function fetchMediaAssets(): Promise<MediaAsset[]> {
  try {
    const snap = await getDocs(query(collection(db, 'media'), limit(100)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as MediaAsset));
  } catch {
    return [];
  }
}

// ---------- One-Click Clinic Content Seeder (Admin only, explicit user action) ----------
export async function seedInitialClinicDatabase(adminEmail: string): Promise<void> {
  const batch = writeBatch(db);

  for (const s of SEED_SERVICES) {
    batch.set(doc(db, 'services', s.id), {
      ...s,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const c of SEED_CONDITIONS) {
    batch.set(doc(db, 'conditions', c.id), {
      ...c,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const t of SEED_THERAPISTS) {
    batch.set(doc(db, 'therapists', t.id), {
      ...t,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const cat of SEED_BLOG_CATEGORIES) {
    batch.set(doc(db, 'blog_categories', cat.id), cat);
  }
  for (const b of SEED_BLOGS) {
    batch.set(doc(db, 'blogs', b.id), {
      ...b,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
  for (const g of SEED_GALLERY) {
    batch.set(doc(db, 'gallery', g.id), g);
  }
  for (const f of SEED_FAQS) {
    batch.set(doc(db, 'faqs', f.id), f);
  }
  for (const p of SEED_PACKAGES) {
    batch.set(doc(db, 'packages', p.id), p);
  }
  for (const area of SEED_HOME_AREAS) {
    batch.set(doc(db, 'home_visit_areas', area.id), area);
  }

  // CMS & Settings docs
  batch.set(doc(db, 'website_content', 'clinic_settings'), {
    sectionKey: 'clinic_settings',
    data: DEFAULT_CLINIC_SETTINGS,
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'website_content', 'booking_settings'), {
    sectionKey: 'booking_settings',
    data: DEFAULT_BOOKING_SETTINGS,
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'website_content', 'seo_settings'), {
    sectionKey: 'seo_settings',
    data: DEFAULT_SEO_SETTINGS,
    updatedAt: serverTimestamp(),
  });
  batch.set(doc(db, 'website_content', 'homepage'), {
    sectionKey: 'homepage',
    data: DEFAULT_HOMEPAGE_CONTENT,
    updatedAt: serverTimestamp(),
  });
  for (const [key, value] of Object.entries(DEFAULT_LEGAL_PAGES)) {
    batch.set(doc(db, 'website_content', key), {
      sectionKey: key,
      data: value,
      updatedAt: serverTimestamp(),
    });
  }

  await batch.commit();
  await logAudit(
    adminEmail,
    'Seeded Database',
    'System',
    'Populated initial clinic services, conditions, therapist profile, blogs, FAQs, packages, gallery, and website content.',
    'seed'
  );
}

// Re-export helpers for clarity
export type {
  AdminUser,
  AppointmentItem,
  BlogCategory,
  BlogPost,
  BookingSettings,
  ClinicSettings,
  ConditionItem,
  EnquiryItem,
  FaqItem,
  GalleryItem,
  HomepageContent,
  HomeVisitArea,
  LegalPageContent,
  MediaAsset,
  NotificationItem,
  PackageItem,
  SeoSettings,
  ServiceItem,
  TestimonialItem,
  TherapistItem,
};
