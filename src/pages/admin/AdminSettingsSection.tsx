import React, { useState } from 'react';
import { Bell, Plus, Save, ShieldCheck } from 'lucide-react';
import {
  markNotificationRead,
  saveAdminUser,
  saveWebsiteContent,
} from '../../services/clinicService';
import type {
  AdminUser,
  AuditLogItem,
  BookingSettings,
  ClinicSettings,
  HomepageContent,
  NotificationItem,
  SeoSettings,
  StaffRole,
} from '../../types/clinic';

type SettingsMode = 'website_content' | 'settings' | 'users' | 'audit_logs' | 'notifications';

interface Props {
  mode: SettingsMode;
  adminEmail: string;
  clinicSettings: ClinicSettings;
  bookingSettings: BookingSettings;
  seoSettings: SeoSettings;
  homepageContent: HomepageContent;
  admins: AdminUser[];
  auditLogs: AuditLogItem[];
  notifications: NotificationItem[];
  onRefresh: () => Promise<void>;
}

const inputCls =
  'w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm focus:border-[#00285E] focus:outline-none';
const labelCls = 'block text-xs font-semibold text-[#00285E] mb-1';

export const AdminSettingsSection: React.FC<Props> = ({
  mode,
  adminEmail,
  clinicSettings,
  bookingSettings,
  seoSettings,
  homepageContent,
  admins,
  auditLogs,
  notifications,
  onRefresh,
}) => {
  const [hp, setHp] = useState<HomepageContent>(homepageContent);
  const [clinic, setClinic] = useState<ClinicSettings>(clinicSettings);
  const [booking, setBooking] = useState<BookingSettings>(bookingSettings);
  const [seo, setSeo] = useState<SeoSettings>(seoSettings);
  const [blockedInput, setBlockedInput] = useState((bookingSettings.blockedDates || []).join(', '));

  const [newUid, setNewUid] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<StaffRole>('RECEPTIONIST');

  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  if (mode === 'notifications') {
    return (
      <div className="space-y-5">
        <h1 className="text-2xl font-bold text-[#00285E]">Notifications</h1>
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {notifications.length === 0 ? (
            <div className="p-12 text-center text-sm text-[#64748B]">
              <Bell className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
              No notifications yet.
            </div>
          ) : (
            notifications.map((n) => (
              <div key={n.id} className={`p-4 flex items-start justify-between gap-4 ${!n.read ? 'bg-[#FFF4EC]/60' : ''}`}>
                <div>
                  <p className="text-sm font-bold text-[#00285E]">{n.title}</p>
                  <p className="text-sm text-[#475569] mt-0.5">{n.message}</p>
                </div>
                {!n.read && (
                  <button
                    type="button"
                    onClick={async () => {
                      await markNotificationRead(n.id);
                      await onRefresh();
                    }}
                    className="text-xs font-semibold text-[#EA5800] whitespace-nowrap"
                  >
                    Mark read
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (mode === 'audit_logs') {
    return (
      <div className="space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-[#00285E]">Audit Logs</h1>
          <p className="text-sm text-[#64748B]">Immutable history of staff edits, bookings, and role updates.</p>
        </div>
        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[680px]">
            <thead className="bg-[#F4F7FB] border-b border-[#E2E8F0] text-xs font-semibold text-[#475569]">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Module</th>
                <th className="px-4 py-3">Action</th>
                <th className="px-4 py-3">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {auditLogs.length === 0 ? (
                <tr><td colSpan={4} className="px-4 py-10 text-center text-[#64748B]">No audit entries logged yet.</td></tr>
              ) : (
                auditLogs.map((l) => (
                  <tr key={l.id}>
                    <td className="px-4 py-3 text-xs text-[#00285E]">{l.userEmail}</td>
                    <td className="px-4 py-3 text-xs font-medium text-[#475569]">{l.module}</td>
                    <td className="px-4 py-3 text-xs font-semibold text-[#EA5800]">{l.action}</td>
                    <td className="px-4 py-3 text-xs text-[#334155]">{l.summary}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (mode === 'users') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#00285E]">Users & Role-Based Access</h1>
          <p className="text-sm text-[#64748B]">Assign Super Admin, Admin, Receptionist, or Therapist roles by Firebase User UID.</p>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (!newUid.trim() || !newEmail.trim()) return;
            setSaving(true);
            try {
              await saveAdminUser(newUid, newEmail, newName || newEmail, newRole, true, adminEmail);
              setNewUid('');
              setNewEmail('');
              setNewName('');
              await onRefresh();
              flash('Staff role assigned.');
            } finally {
              setSaving(false);
            }
          }}
          className="bg-white border border-[#E2E8F0] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
        >
          <div><label className={labelCls}>Firebase UID *</label><input required className={inputCls} value={newUid} onChange={(e) => setNewUid(e.target.value)} placeholder="User UID" /></div>
          <div><label className={labelCls}>Email *</label><input required type="email" className={inputCls} value={newEmail} onChange={(e) => setNewEmail(e.target.value)} placeholder="staff@clinic.com" /></div>
          <div><label className={labelCls}>Name</label><input className={inputCls} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Full name" /></div>
          <div>
            <label className={labelCls}>Role</label>
            <select className={inputCls} value={newRole} onChange={(e) => setNewRole(e.target.value as StaffRole)}>
              <option value="SUPER_ADMIN">SUPER ADMIN</option>
              <option value="ADMIN">ADMIN</option>
              <option value="RECEPTIONIST">RECEPTIONIST</option>
              <option value="THERAPIST">THERAPIST</option>
            </select>
          </div>
          <button type="submit" disabled={saving} className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">
            <Plus className="w-4 h-4" /> Assign Role
          </button>
        </form>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          <div className="p-4 flex items-center gap-3 text-sm bg-[#F4F7FB]">
            <ShieldCheck className="w-5 h-5 text-[#00285E]" />
            <span>Owner account <strong>u8901820@gmail.com</strong> holds permanent Super Admin access.</span>
          </div>
          {admins.map((a) => (
            <div key={a.id} className="p-4 flex items-center justify-between gap-4 text-sm">
              <div>
                <p className="font-semibold text-[#00285E]">{a.displayName}</p>
                <p className="text-xs text-[#64748B]">{a.email} · UID: {a.id}</p>
              </div>
              <span className="text-xs font-semibold text-[#EA5800]">{a.role.replace('_', ' ')}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'website_content') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#00285E]">Website Content CMS</h1>
            <p className="text-sm text-[#64748B]">Update homepage headlines, mission, vision, and CTA copy live.</p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={async () => {
              setSaving(true);
              try {
                await saveWebsiteContent('homepage', hp, adminEmail);
                await onRefresh();
                flash('Homepage & About content updated across all devices.');
              } finally {
                setSaving(false);
              }
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
          >
            <Save className="w-4 h-4" /> Save Content
          </button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelCls}>Hero Eyebrow</label><input className={inputCls} value={hp.heroEyebrow} onChange={(e) => setHp({ ...hp, heroEyebrow: e.target.value })} /></div>
            <div><label className={labelCls}>Hero Headline</label><input className={inputCls} value={hp.heroHeadline} onChange={(e) => setHp({ ...hp, heroHeadline: e.target.value })} /></div>
          </div>
          <div><label className={labelCls}>Hero Subheadline</label><textarea rows={2} className={inputCls} value={hp.heroSubheadline} onChange={(e) => setHp({ ...hp, heroSubheadline: e.target.value })} /></div>
          <div><label className={labelCls}>Clinic Intro Title</label><input className={inputCls} value={hp.introTitle} onChange={(e) => setHp({ ...hp, introTitle: e.target.value })} /></div>
          <div><label className={labelCls}>Clinic Intro Body</label><textarea rows={3} className={inputCls} value={hp.introBody} onChange={(e) => setHp({ ...hp, introBody: e.target.value })} /></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelCls}>Mission Statement</label><textarea rows={3} className={inputCls} value={hp.mission} onChange={(e) => setHp({ ...hp, mission: e.target.value })} /></div>
            <div><label className={labelCls}>Vision Statement</label><textarea rows={3} className={inputCls} value={hp.vision} onChange={(e) => setHp({ ...hp, vision: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div><label className={labelCls}>CTA Headline</label><input className={inputCls} value={hp.ctaHeadline} onChange={(e) => setHp({ ...hp, ctaHeadline: e.target.value })} /></div>
            <div><label className={labelCls}>CTA Supporting Text</label><input className={inputCls} value={hp.ctaSubtext} onChange={(e) => setHp({ ...hp, ctaSubtext: e.target.value })} /></div>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- Clinic Settings, Availability & SEO ----------------
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#00285E]">Clinic Settings, Availability & SEO</h1>
          <p className="text-sm text-[#64748B]">Manage clinic info, booking hours, holidays, and search metadata.</p>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            try {
              const nextBooking: BookingSettings = {
                ...booking,
                blockedDates: blockedInput
                  .split(',')
                  .map((s) => s.trim())
                  .filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s)),
              };
              await Promise.all([
                saveWebsiteContent('clinic_settings', clinic, adminEmail),
                saveWebsiteContent('booking_settings', nextBooking, adminEmail),
                saveWebsiteContent('seo_settings', seo, adminEmail),
              ]);
              await onRefresh();
              flash('Clinic settings, availability rules, and SEO saved.');
            } finally {
              setSaving(false);
            }
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
        >
          <Save className="w-4 h-4" /> Save All Settings
        </button>
      </div>
      {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-[#00285E]">Clinic & Contact Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div><label className={labelCls}>Clinic Name</label><input className={inputCls} value={clinic.clinicName} onChange={(e) => setClinic({ ...clinic, clinicName: e.target.value })} /></div>
          <div><label className={labelCls}>Tagline</label><input className={inputCls} value={clinic.tagline} onChange={(e) => setClinic({ ...clinic, tagline: e.target.value })} /></div>
          <div><label className={labelCls}>Phone</label><input className={inputCls} value={clinic.phone} onChange={(e) => setClinic({ ...clinic, phone: e.target.value })} /></div>
          <div><label className={labelCls}>WhatsApp Number</label><input className={inputCls} value={clinic.whatsapp} onChange={(e) => setClinic({ ...clinic, whatsapp: e.target.value })} /></div>
          <div><label className={labelCls}>Email</label><input className={inputCls} value={clinic.email} onChange={(e) => setClinic({ ...clinic, email: e.target.value })} /></div>
          <div><label className={labelCls}>Working Hours Text</label><input className={inputCls} value={clinic.workingHoursSummary} onChange={(e) => setClinic({ ...clinic, workingHoursSummary: e.target.value })} /></div>
          <div><label className={labelCls}>Address</label><input className={inputCls} value={clinic.address} onChange={(e) => setClinic({ ...clinic, address: e.target.value })} /></div>
          <div><label className={labelCls}>City / Postal</label><input className={inputCls} value={clinic.city} onChange={(e) => setClinic({ ...clinic, city: e.target.value })} /></div>
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-[#00285E]">Appointment Availability Rules</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div><label className={labelCls}>Start Hour</label><input type="time" className={inputCls} value={booking.startHour} onChange={(e) => setBooking({ ...booking, startHour: e.target.value })} /></div>
          <div><label className={labelCls}>End Hour</label><input type="time" className={inputCls} value={booking.endHour} onChange={(e) => setBooking({ ...booking, endHour: e.target.value })} /></div>
          <div><label className={labelCls}>Break Start</label><input type="time" className={inputCls} value={booking.breakStart} onChange={(e) => setBooking({ ...booking, breakStart: e.target.value })} /></div>
          <div><label className={labelCls}>Break End</label><input type="time" className={inputCls} value={booking.breakEnd} onChange={(e) => setBooking({ ...booking, breakEnd: e.target.value })} /></div>
          <div><label className={labelCls}>Slot Min</label><input type="number" min={15} max={120} className={inputCls} value={booking.slotDurationMinutes} onChange={(e) => setBooking({ ...booking, slotDurationMinutes: Number(e.target.value) })} /></div>
        </div>
        <div>
          <label className={labelCls}>Blocked Holidays / Dates (comma-separated YYYY-MM-DD)</label>
          <input className={inputCls} value={blockedInput} onChange={(e) => setBlockedInput(e.target.value)} placeholder="2026-12-25, 2027-01-01" />
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-[#00285E]">SEO Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className={labelCls}>Default Site Title</label><input className={inputCls} value={seo.siteTitle} onChange={(e) => setSeo({ ...seo, siteTitle: e.target.value })} /></div>
          <div><label className={labelCls}>Canonical Base URL</label><input className={inputCls} value={seo.canonicalBaseUrl} onChange={(e) => setSeo({ ...seo, canonicalBaseUrl: e.target.value })} /></div>
        </div>
        <div><label className={labelCls}>Meta Description</label><textarea rows={2} className={inputCls} value={seo.metaDescription} onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })} /></div>
      </div>
    </div>
  );
};
