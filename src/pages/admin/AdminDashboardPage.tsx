import React, { useCallback, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';
import { useAuth } from '../../contexts/AuthContext';
import { useClinicData } from '../../contexts/ClinicDataContext';
import {
  fetchAdminList,
  fetchAuditLogs,
  fetchMediaAssets,
  fetchNotifications,
  seedInitialClinicDatabase,
} from '../../services/clinicService';
import type {
  AdminUser,
  AppointmentItem,
  AuditLogItem,
  BlogPost,
  ConditionItem,
  EnquiryItem,
  FaqItem,
  GalleryItem,
  HomeVisitArea,
  MediaAsset,
  NotificationItem,
  PackageItem,
  ServiceItem,
  TestimonialItem,
  TherapistItem,
} from '../../types/clinic';
import { AdminLayout, type AdminModuleKey } from './AdminLayout';
import { AdminOverviewSection } from './AdminOverviewSection';
import { AdminAppointmentsSection } from './AdminAppointmentsSection';
import { AdminCmsSection } from './AdminCmsSection';
import { AdminSettingsSection } from './AdminSettingsSection';

export const AdminDashboardPage: React.FC = () => {
  const { user, authReady, isAuthorizedStaff, isContentAdmin } = useAuth();
  const publicData = useClinicData();

  const [activeModule, setActiveModule] = useState<AdminModuleKey>('dashboard');
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [conditions, setConditions] = useState<ConditionItem[]>([]);
  const [therapists, setTherapists] = useState<TherapistItem[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [homeAreas, setHomeAreas] = useState<HomeVisitArea[]>([]);
  const [media, setMedia] = useState<MediaAsset[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const loadAllAdminData = useCallback(async () => {
    if (!user || !isAuthorizedStaff) return;
    setLoading(true);
    try {
      const readCol = async <T,>(col: string, maxRows = 100): Promise<T[]> => {
        try {
          const snap = await getDocs(query(collection(db, col), limit(maxRows)));
          return snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as T));
        } catch {
          return [];
        }
      };

      const aptPromise = getDocs(
        query(collection(db, 'appointments'), orderBy('createdAt', 'desc'), limit(150))
      )
        .then((s) => s.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as AppointmentItem)))
        .catch(() => readCol<AppointmentItem>('appointments', 150));

      const enqPromise = getDocs(
        query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(100))
      )
        .then((s) => s.docs.map((d) => ({ id: d.id, ...(d.data() as object) } as EnquiryItem)))
        .catch(() => []);

      const [
        aptList,
        enqList,
        svcList,
        condList,
        thList,
        blogList,
        testList,
        galList,
        faqList,
        pkgList,
        areaList,
        mediaList,
        adminList,
        logList,
        notifList,
      ] = await Promise.all([
        aptPromise,
        enqPromise,
        readCol<ServiceItem>('services'),
        readCol<ConditionItem>('conditions'),
        readCol<TherapistItem>('therapists'),
        readCol<BlogPost>('blogs'),
        readCol<TestimonialItem>('testimonials'),
        readCol<GalleryItem>('gallery'),
        readCol<FaqItem>('faqs'),
        readCol<PackageItem>('packages'),
        readCol<HomeVisitArea>('home_visit_areas'),
        fetchMediaAssets(),
        isContentAdmin ? fetchAdminList().catch(() => []) : Promise.resolve([]),
        isContentAdmin ? fetchAuditLogs() : Promise.resolve([]),
        fetchNotifications(),
      ]);

      setAppointments(aptList);
      setEnquiries(enqList);
      setServices(svcList.length > 0 ? svcList.sort((a, b) => (a.order ?? 99) - (b.order ?? 99)) : publicData.services);
      setConditions(condList.length > 0 ? condList : publicData.conditions);
      setTherapists(thList.length > 0 ? thList : publicData.therapists);
      setBlogs(blogList.length > 0 ? blogList : publicData.blogs);
      setTestimonials(testList);
      setGallery(galList.length > 0 ? galList : publicData.gallery);
      setFaqs(faqList.length > 0 ? faqList : publicData.faqs);
      setPackages(pkgList.length > 0 ? pkgList : publicData.packages);
      setHomeAreas(areaList.length > 0 ? areaList : publicData.homeAreas);
      setMedia(mediaList);
      setAdmins(adminList);
      setAuditLogs(logList);
      setNotifications(notifList);
    } finally {
      setLoading(false);
    }
  }, [user, isAuthorizedStaff, isContentAdmin, publicData.services, publicData.conditions, publicData.therapists, publicData.blogs, publicData.gallery, publicData.faqs, publicData.packages, publicData.homeAreas]);

  useEffect(() => {
    if (authReady && isAuthorizedStaff) {
      loadAllAdminData();
    }
  }, [authReady, isAuthorizedStaff, loadAllAdminData]);

  const handleRefreshBoth = useCallback(async () => {
    await publicData.refreshPublicData();
    await loadAllAdminData();
  }, [publicData, loadAllAdminData]);

  const handleSeedDatabase = async () => {
    if (!user?.email) return;
    setSeeding(true);
    try {
      await seedInitialClinicDatabase(user.email);
      await handleRefreshBoth();
    } finally {
      setSeeding(false);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F7FB] text-sm font-medium text-[#00285E]">
        Verifying session...
      </div>
    );
  }

  if (!user || !isAuthorizedStaff) {
    return <Navigate to="/admin/login" replace />;
  }

  const unreadCount = notifications.filter((n) => !n.read).length;
  const adminEmail = user.email || 'admin';

  return (
    <AdminLayout
      activeModule={activeModule}
      onSelectModule={setActiveModule}
      unreadNotifications={unreadCount}
    >
      {loading && activeModule === 'dashboard' ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-24 rounded-xl bg-white border border-[#E2E8F0] animate-pulse" />
          ))}
        </div>
      ) : activeModule === 'dashboard' ? (
        <AdminOverviewSection
          appointments={appointments}
          enquiries={enquiries}
          blogs={blogs}
          services={services}
          therapists={therapists}
          testimonials={testimonials}
          isSeededInCloud={publicData.isSeededInCloud}
          seeding={seeding}
          onSeedDatabase={handleSeedDatabase}
          onNavigate={setActiveModule}
          canManageContent={isContentAdmin}
        />
      ) : activeModule === 'appointments' || activeModule === 'calendar' ? (
        <AdminAppointmentsSection
          mode={activeModule === 'calendar' ? 'calendar' : 'table'}
          appointments={appointments}
          services={services}
          therapists={therapists}
          adminEmail={adminEmail}
          canDelete={isContentAdmin}
          onRefresh={handleRefreshBoth}
        />
      ) : activeModule === 'website_content' ||
        activeModule === 'settings' ||
        activeModule === 'users' ||
        activeModule === 'audit_logs' ||
        activeModule === 'notifications' ? (
        <AdminSettingsSection
          mode={activeModule}
          adminEmail={adminEmail}
          clinicSettings={publicData.clinicSettings}
          bookingSettings={publicData.bookingSettings}
          seoSettings={publicData.seoSettings}
          homepageContent={publicData.homepageContent}
          admins={admins}
          auditLogs={auditLogs}
          notifications={notifications}
          onRefresh={handleRefreshBoth}
        />
      ) : (
        <AdminCmsSection
          tab={activeModule}
          adminEmail={adminEmail}
          enquiries={enquiries}
          services={services}
          conditions={conditions}
          therapists={therapists}
          blogs={blogs}
          testimonials={testimonials}
          gallery={gallery}
          faqs={faqs}
          packages={packages}
          homeAreas={homeAreas}
          media={media}
          onRefresh={handleRefreshBoth}
        />
      )}
    </AdminLayout>
  );
};
