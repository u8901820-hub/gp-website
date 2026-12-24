import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Database, Plus } from 'lucide-react';
import type {
  AppointmentItem,
  BlogPost,
  EnquiryItem,
  ServiceItem,
  TestimonialItem,
  TherapistItem,
} from '../../types/clinic';
import type { AdminModuleKey } from './AdminLayout';

interface OverviewProps {
  appointments: AppointmentItem[];
  enquiries: EnquiryItem[];
  blogs: BlogPost[];
  services: ServiceItem[];
  therapists: TherapistItem[];
  testimonials: TestimonialItem[];
  isSeededInCloud: boolean;
  seeding: boolean;
  onSeedDatabase: () => void;
  onNavigate: (mod: AdminModuleKey) => void;
  canManageContent: boolean;
}

export const AdminOverviewSection: React.FC<OverviewProps> = ({
  appointments,
  enquiries,
  blogs,
  services,
  therapists,
  testimonials,
  isSeededInCloud,
  seeding,
  onSeedDatabase,
  onNavigate,
  canManageContent,
}) => {
  const todayIso = new Date().toISOString().slice(0, 10);

  const metrics = useMemo(() => {
    const todayCount = appointments.filter((a) => a.date === todayIso).length;
    const pending = appointments.filter((a) => a.status === 'Pending').length;
    const confirmed = appointments.filter((a) => a.status === 'Confirmed').length;
    const completed = appointments.filter((a) => a.status === 'Completed').length;
    const cancelled = appointments.filter((a) => a.status === 'Cancelled').length;
    const newEnq = enquiries.filter((e) => e.status === 'New').length;
    const publishedBlogs = blogs.filter((b) => b.status === 'Published').length;
    return { todayCount, pending, confirmed, completed, cancelled, newEnq, publishedBlogs };
  }, [appointments, enquiries, blogs, todayIso]);

  const statusChartData = useMemo(
    () => [
      { status: 'Pending', count: metrics.pending, fill: '#FF6B00' },
      { status: 'Confirmed', count: metrics.confirmed, fill: '#00285E' },
      { status: 'Completed', count: metrics.completed, fill: '#00529B' },
      { status: 'Cancelled', count: metrics.cancelled, fill: '#94A3B8' },
    ],
    [metrics]
  );

  const servicePopularityData = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of appointments) {
      counts.set(a.serviceName, (counts.get(a.serviceName) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name: name.length > 18 ? `${name.slice(0, 18)}…` : name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [appointments]);

  const kpis = [
    { label: 'Total Appointments', value: appointments.length },
    { label: "Today's Appointments", value: metrics.todayCount },
    { label: 'Pending Approval', value: metrics.pending },
    { label: 'Confirmed Visits', value: metrics.confirmed },
    { label: 'Completed Visits', value: metrics.completed },
    { label: 'New Enquiries', value: metrics.newEnq },
    { label: 'Published Blogs', value: metrics.publishedBlogs },
    { label: 'Services / Team', value: `${services.length} / ${therapists.length}` },
  ];

  return (
    <div className="space-y-8">
      {/* Header & Quick Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#00285E]">Clinic Overview</h1>
          <p className="text-sm text-[#64748B] mt-1">
            Live metrics synchronized directly from your cloud database ({testimonials.length} testimonials recorded).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('appointments')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Appointments
          </button>
          {canManageContent && (
            <>
              <button
                type="button"
                onClick={() => onNavigate('blogs')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00285E] hover:bg-[#0A3C7D] text-white text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" /> Add Blog
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#CBD5E1] bg-white hover:border-[#00285E] text-[#00285E] text-xs font-semibold"
              >
                <Plus className="w-3.5 h-3.5" /> Add Service
              </button>
            </>
          )}
        </div>
      </div>

      {/* Explicit Cloud Seeding Banner (only shown when Firestore has no catalog records yet) */}
      {canManageContent && !isSeededInCloud && (
        <div className="rounded-2xl border border-[#FF6B00]/40 bg-[#FFF4EC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#00285E] mb-1">
              Initialize your cloud database with starter clinic content
            </h2>
            <p className="text-sm text-[#475569]">
              Populate editable services, conditions, Dr. Gautham Srinivas profile, blogs, FAQs, care packages, gallery, and legal pages into Firestore so every edit syncs across all devices. (No fake appointments or fake reviews are added.)
            </p>
          </div>
          <button
            type="button"
            disabled={seeding}
            onClick={onSeedDatabase}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] disabled:opacity-60 text-white text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <Database className="w-4 h-4" />
            {seeding ? 'Saving to Cloud...' : 'Seed Clinic Content'}
          </button>
        </div>
      )}

      {/* KPI Grid — real database counts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white border border-[#E2E8F0] rounded-xl p-5">
            <p className="text-xs text-[#64748B] font-medium mb-2">{kpi.label}</p>
            <p className="text-2xl sm:text-3xl font-bold text-[#00285E] tabular-nums">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#00285E] mb-4">Appointments by Status</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="status" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {statusChartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <h2 className="text-base font-bold text-[#00285E] mb-4">Service Popularity</h2>
          {servicePopularityData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-sm text-[#64748B] text-center px-6">
              Charts update automatically as real patient appointments are submitted.
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={servicePopularityData} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11, fill: '#334155' }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#00285E" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent Appointments & Enquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#00285E]">Recent Appointments</h2>
            <button
              type="button"
              onClick={() => onNavigate('appointments')}
              className="text-xs font-semibold text-[#EA5800] hover:underline"
            >
              Manage all
            </button>
          </div>
          {appointments.length === 0 ? (
            <p className="text-sm text-[#64748B] py-6">No appointments recorded yet.</p>
          ) : (
            <div className="divide-y divide-[#F1F5F9]">
              {appointments.slice(0, 5).map((apt) => (
                <div key={apt.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#00285E] truncate">{apt.patientName}</p>
                    <p className="text-xs text-[#64748B] truncate">
                      {apt.serviceName} · <span className="tabular-nums">{apt.date} {apt.time}</span>
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#EA5800] shrink-0">{apt.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-[#00285E]">Recent Enquiries</h2>
            <button
              type="button"
              onClick={() => onNavigate('enquiries')}
              className="text-xs font-semibold text-[#EA5800] hover:underline"
            >
              View inbox
            </button>
          </div>
          {enquiries.length === 0 ? (
            <p className="text-sm text-[#64748B] py-6">No contact enquiries yet.</p>
          ) : (
            <div className="divide-y divide-[#F1F5F9]">
              {enquiries.slice(0, 5).map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#00285E] truncate">{enq.subject}</p>
                    <p className="text-xs text-[#64748B] truncate">{enq.name} · {enq.phone}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#00285E] shrink-0">{enq.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
