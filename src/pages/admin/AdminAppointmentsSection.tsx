import React, { useMemo, useState } from 'react';
import { Calendar, Plus, Search, Trash2, X } from 'lucide-react';
import type {
  AppointmentItem,
  AppointmentStatus,
  ServiceItem,
  TherapistItem,
} from '../../types/clinic';
import {
  bookAppointment,
  deleteAppointmentAndUnlock,
  rescheduleAppointment,
  updateAppointmentStatus,
} from '../../services/clinicService';

interface Props {
  mode: 'table' | 'calendar';
  appointments: AppointmentItem[];
  services: ServiceItem[];
  therapists: TherapistItem[];
  adminEmail: string;
  canDelete: boolean;
  onRefresh: () => Promise<void>;
}

const STATUS_OPTIONS: AppointmentStatus[] = [
  'Pending',
  'Confirmed',
  'Rescheduled',
  'Completed',
  'Cancelled',
  'No Show',
];

const STATUS_TEXT_COLOR: Record<AppointmentStatus, string> = {
  Pending: 'text-[#C84B00]',
  Confirmed: 'text-[#00285E]',
  Rescheduled: 'text-[#00529B]',
  Completed: 'text-[#15803D]',
  Cancelled: 'text-[#64748B]',
  'No Show': 'text-[#B91C1C]',
};

export const AdminAppointmentsSection: React.FC<Props> = ({
  mode,
  appointments,
  services,
  therapists,
  adminEmail,
  canDelete,
  onRefresh,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [dateFilter, setDateFilter] = useState('');
  const [selected, setSelected] = useState<AppointmentItem | null>(null);
  const [reschedDate, setReschedDate] = useState('');
  const [reschedTime, setReschedTime] = useState('');
  const [notesDraft, setNotesDraft] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Quick manual booking state
  const [mName, setMName] = useState('');
  const [mPhone, setMPhone] = useState('');
  const [mEmail, setMEmail] = useState('');
  const [mServiceId, setMServiceId] = useState(services[0]?.id || '');
  const [mTherapistId, setMTherapistId] = useState(therapists[0]?.id || '');
  const [mDate, setMDate] = useState(new Date().toISOString().slice(0, 10));
  const [mTime, setMTime] = useState('10:00 AM');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((a) => {
      const okStatus = statusFilter === 'All' || a.status === statusFilter;
      const okDate = !dateFilter || a.date === dateFilter;
      const okQ =
        !q ||
        a.patientName.toLowerCase().includes(q) ||
        a.phone.toLowerCase().includes(q) ||
        a.appointmentCode.toLowerCase().includes(q) ||
        a.serviceName.toLowerCase().includes(q);
      return okStatus && okDate && okQ;
    });
  }, [appointments, search, statusFilter, dateFilter]);

  const groupedByDate = useMemo(() => {
    const map = new Map<string, AppointmentItem[]>();
    for (const a of filtered) {
      const arr = map.get(a.date) || [];
      arr.push(a);
      map.set(a.date, arr);
    }
    return Array.from(map.entries()).sort(([d1], [d2]) => d1.localeCompare(d2));
  }, [filtered]);

  const handleStatus = async (apt: AppointmentItem, status: AppointmentStatus) => {
    setBusy(true);
    try {
      await updateAppointmentStatus(apt, status, adminEmail);
      setFeedback(`${apt.appointmentCode} updated to ${status}.`);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const handleSaveDetails = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      if (
        reschedDate &&
        reschedTime &&
        (reschedDate !== selected.date || reschedTime !== selected.time)
      ) {
        await rescheduleAppointment(
          selected,
          reschedDate,
          reschedTime,
          selected.therapistId,
          selected.therapistName,
          adminEmail
        );
      }
      if (notesDraft !== (selected.notes || '')) {
        await updateAppointmentStatus(selected, selected.status, adminEmail, notesDraft);
      }
      setFeedback(`Updated ${selected.appointmentCode}.`);
      setSelected(null);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (apt: AppointmentItem) => {
    if (!window.confirm(`Delete appointment ${apt.appointmentCode} for ${apt.patientName}?`)) return;
    setBusy(true);
    try {
      await deleteAppointmentAndUnlock(apt, adminEmail);
      setFeedback(`Deleted ${apt.appointmentCode}.`);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  };

  const handleCreateManual = async (e: React.FormEvent) => {
    e.preventDefault();
    const svc = services.find((s) => s.id === mServiceId) || services[0];
    const th = therapists.find((t) => t.id === mTherapistId) || therapists[0];
    if (!svc || !th || !mName.trim() || !mPhone.trim() || !mEmail.trim()) return;
    setBusy(true);
    try {
      await bookAppointment({
        patientName: mName,
        phone: mPhone,
        email: mEmail,
        patientType: 'New Patient',
        serviceId: svc.id,
        serviceName: svc.title,
        therapistId: th.id,
        therapistName: th.name,
        date: mDate,
        time: mTime,
        visitType: 'Clinic Visit',
        consent: true,
      });
      setShowAdd(false);
      setMName('');
      setMPhone('');
      setMEmail('');
      setFeedback('Manual appointment added.');
      await onRefresh();
    } catch {
      setFeedback('Slot may already be booked. Choose another time.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#00285E]">
            {mode === 'calendar' ? 'Appointment Calendar' : 'Appointments Management'}
          </h1>
          <p className="text-sm text-[#64748B]">
            Confirm, reschedule, complete, or cancel patient bookings with automatic slot locking.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#EA5800] text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" /> New Appointment
        </button>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E] flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')} aria-label="Dismiss">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search patient name, phone, or appointment ID..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm"
        >
          <option value="All">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input
          type="date"
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm tabular-nums"
        />
      </div>

      {mode === 'calendar' ? (
        groupedByDate.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-12 text-center text-sm text-[#64748B]">
            <Calendar className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
            No scheduled appointments match the current filter.
          </div>
        ) : (
          <div className="space-y-4">
            {groupedByDate.map(([date, list]) => (
              <div key={date} className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 bg-[#F4F7FB] border-b border-[#E2E8F0] flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#00285E] tabular-nums">{date}</h2>
                  <span className="text-xs text-[#64748B] tabular-nums">{list.length} visits</span>
                </div>
                <div className="divide-y divide-[#F1F5F9]">
                  {list.sort((a, b) => a.time.localeCompare(b.time)).map((apt) => (
                    <button
                      key={apt.id}
                      type="button"
                      onClick={() => {
                        setSelected(apt);
                        setReschedDate(apt.date);
                        setReschedTime(apt.time);
                        setNotesDraft(apt.notes || '');
                      }}
                      className="w-full px-5 py-3.5 flex flex-wrap items-center justify-between gap-4 hover:bg-[#F4F7FB]/70 text-left text-sm"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="font-mono text-xs font-semibold text-[#00285E] tabular-nums w-20 shrink-0">
                          {apt.time}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#00285E] truncate">{apt.patientName}</p>
                          <p className="text-xs text-[#64748B] truncate">
                            {apt.serviceName} · {apt.therapistName} · {apt.visitType}
                          </p>
                        </div>
                      </div>
                      <span className={`text-xs font-semibold ${STATUS_TEXT_COLOR[apt.status]}`}>
                        {apt.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-x-auto">
          <table className="w-full text-sm text-left min-w-[820px]">
            <thead className="bg-[#F4F7FB] border-b border-[#E2E8F0] text-xs font-semibold text-[#475569]">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Therapist</th>
                <th className="px-4 py-3">Date & Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-[#64748B]">
                    No appointments found.
                  </td>
                </tr>
              ) : (
                filtered.map((apt) => (
                  <tr key={apt.id} className="hover:bg-[#F4F7FB]/50">
                    <td className="px-4 py-3 font-mono text-xs text-[#00285E] tabular-nums whitespace-nowrap">
                      {apt.appointmentCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#00285E]">{apt.patientName}</p>
                      <p className="text-xs text-[#64748B] tabular-nums">{apt.phone}</p>
                    </td>
                    <td className="px-4 py-3 text-[#334155]">{apt.serviceName}</td>
                    <td className="px-4 py-3 text-[#475569]">{apt.therapistName}</td>
                    <td className="px-4 py-3 tabular-nums whitespace-nowrap text-[#00285E]">
                      {apt.date} · {apt.time}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        disabled={busy}
                        value={apt.status}
                        onChange={(e) => handleStatus(apt, e.target.value as AppointmentStatus)}
                        className={`text-xs font-semibold bg-transparent border border-[#E2E8F0] rounded-lg px-2 py-1 ${STATUS_TEXT_COLOR[apt.status]}`}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(apt);
                          setReschedDate(apt.date);
                          setReschedTime(apt.time);
                          setNotesDraft(apt.notes || '');
                        }}
                        className="text-xs font-semibold text-[#00285E] hover:text-[#FF6B00] mr-3"
                      >
                        Details
                      </button>
                      {canDelete && (
                        <button
                          type="button"
                          aria-label={`Delete ${apt.appointmentCode}`}
                          onClick={() => handleDelete(apt)}
                          className="text-[#94A3B8] hover:text-[#DC2626]"
                        >
                          <Trash2 className="w-4 h-4 inline" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Appointment Detail / Reschedule Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-[#EA5800] font-semibold">{selected.appointmentCode}</p>
                <h2 className="text-xl font-bold text-[#00285E]">{selected.patientName}</h2>
              </div>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close">
                <X className="w-5 h-5 text-[#64748B]" />
              </button>
            </div>
            <div className="text-sm text-[#334155] space-y-1.5 bg-[#F4F7FB] p-4 rounded-xl">
              <p><strong>Phone:</strong> {selected.phone}</p>
              <p><strong>Email:</strong> {selected.email}</p>
              <p><strong>Service:</strong> {selected.serviceName} ({selected.visitType})</p>
              <p><strong>Therapist:</strong> {selected.therapistName}</p>
              {selected.reason && <p><strong>Reason:</strong> {selected.reason}</p>}
              {selected.message && <p><strong>Message:</strong> {selected.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#00285E] mb-1">Reschedule Date</label>
                <input
                  type="date"
                  value={reschedDate}
                  onChange={(e) => setReschedDate(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#00285E] mb-1">Reschedule Time</label>
                <input
                  type="text"
                  value={reschedTime}
                  onChange={(e) => setReschedTime(e.target.value)}
                  className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm tabular-nums"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#00285E] mb-1">Internal Staff Notes</label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg border border-[#CBD5E1] text-sm font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveDetails}
                className="px-5 py-2 rounded-lg bg-[#00285E] text-white text-sm font-semibold hover:bg-[#0A3C7D]"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual Appointment Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateManual}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#00285E]">Add Manual Appointment</h2>
              <button type="button" onClick={() => setShowAdd(false)}><X className="w-5 h-5" /></button>
            </div>
            <input required placeholder="Patient Name" value={mName} onChange={(e) => setMName(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input required placeholder="Phone" value={mPhone} onChange={(e) => setMPhone(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm" />
              <input required type="email" placeholder="Email" value={mEmail} onChange={(e) => setMEmail(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select value={mServiceId} onChange={(e) => setMServiceId(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm">
                {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
              </select>
              <select value={mTherapistId} onChange={(e) => setMTherapistId(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm">
                {therapists.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="date" value={mDate} onChange={(e) => setMDate(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm" />
              <input placeholder="e.g. 10:00 AM" value={mTime} onChange={(e) => setMTime(e.target.value)} className="w-full px-3 py-2 border border-[#CBD5E1] rounded-lg text-sm" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-[#CBD5E1] text-sm font-semibold">Cancel</button>
              <button type="submit" disabled={busy} className="px-5 py-2 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold">Create Booking</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
