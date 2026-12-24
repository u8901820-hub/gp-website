import React, { useState } from 'react';
import { Check, Copy, Plus, Trash2, X } from 'lucide-react';
import {
  removeDocument,
  slugify,
  updateEnquiryStatus,
  upsertDocument,
} from '../../services/clinicService';
import { RichTextEditor } from '../../components/RichTextEditor';
import { BRAND_ASSETS } from '../../data/seedData';
import type {
  BlogPost,
  ConditionItem,
  EnquiryItem,
  EnquiryStatus,
  FaqItem,
  GalleryItem,
  HomeVisitArea,
  MediaAsset,
  PackageItem,
  ServiceItem,
  TestimonialItem,
  TherapistItem,
} from '../../types/clinic';

type CmsTab =
  | 'enquiries'
  | 'services'
  | 'conditions'
  | 'therapists'
  | 'blogs'
  | 'testimonials'
  | 'gallery'
  | 'faqs'
  | 'packages'
  | 'home_areas'
  | 'media';

interface Props {
  tab: CmsTab;
  adminEmail: string;
  enquiries: EnquiryItem[];
  services: ServiceItem[];
  conditions: ConditionItem[];
  therapists: TherapistItem[];
  blogs: BlogPost[];
  testimonials: TestimonialItem[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  packages: PackageItem[];
  homeAreas: HomeVisitArea[];
  media: MediaAsset[];
  onRefresh: () => Promise<void>;
}

const inputCls =
  'w-full px-3.5 py-2.5 rounded-lg border border-[#CBD5E1] bg-white text-sm focus:border-[#00285E] focus:outline-none';
const labelCls = 'block text-xs font-semibold text-[#00285E] mb-1';

export const AdminCmsSection: React.FC<Props> = ({
  tab,
  adminEmail,
  enquiries,
  services,
  conditions,
  therapists,
  blogs,
  testimonials,
  gallery,
  faqs,
  packages,
  homeAreas,
  media,
  onRefresh,
}) => {
  const [notice, setNotice] = useState('');
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [enqFilter, setEnqFilter] = useState('All');
  const [copiedUrl, setCopiedUrl] = useState('');

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  const handleSave = async (col: string, label: string, payload: Record<string, unknown>) => {
    setSaving(true);
    try {
      await upsertDocument(col, payload as { id: string }, adminEmail, label);
      setEditing(null);
      await onRefresh();
      flash(`${label} saved and synced to the public website.`);
    } catch {
      flash(`Could not save ${label}. Please check required fields.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (col: string, id: string, label: string) => {
    if (!window.confirm(`Delete this ${label} record?`)) return;
    setSaving(true);
    try {
      await removeDocument(col, id, adminEmail, label);
      await onRefresh();
      flash(`${label} deleted.`);
    } finally {
      setSaving(false);
    }
  };

  const toList = (val: unknown): string[] =>
    Array.isArray(val)
      ? val.map(String).filter(Boolean)
      : String(val || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

  // ---------------- Enquiries ----------------
  if (tab === 'enquiries') {
    const list = enquiries.filter((e) => enqFilter === 'All' || e.status === enqFilter);
    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-[#00285E]">Contact Enquiries</h1>
            <p className="text-sm text-[#64748B]">Track and follow up on visitor messages.</p>
          </div>
          <select
            value={enqFilter}
            onChange={(e) => setEnqFilter(e.target.value)}
            className="px-3.5 py-2 rounded-lg border border-[#CBD5E1] bg-white text-sm w-fit"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Converted">Converted</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {list.length === 0 ? (
            <p className="p-10 text-center text-sm text-[#64748B]">No enquiries found.</p>
          ) : (
            list.map((enq) => (
              <div key={enq.id} className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <p className="text-base font-bold text-[#00285E]">{enq.subject}</p>
                  <p className="text-xs text-[#64748B]">
                    {enq.name} · {enq.phone} · {enq.email}
                  </p>
                  <p className="text-sm text-[#334155] pt-1 leading-relaxed">{enq.message}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={enq.status}
                    onChange={async (e) => {
                      await updateEnquiryStatus(enq, e.target.value as EnquiryStatus, adminEmail);
                      await onRefresh();
                      flash('Enquiry status updated.');
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[#CBD5E1] text-xs font-semibold bg-white"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Converted</option>
                    <option>Archived</option>
                  </select>
                  <button
                    type="button"
                    aria-label="Delete enquiry"
                    onClick={() => handleDelete('enquiries', enq.id, 'Enquiry')}
                    className="p-2 text-[#94A3B8] hover:text-[#DC2626]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // ---------------- Services ----------------
  if (tab === 'services') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#00285E]">Services CMS</h1>
            <p className="text-sm text-[#64748B]">Changes reflect immediately on /services and homepage.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: '',
                title: '',
                slug: '',
                category: 'Orthopedic Care',
                shortDescription: '',
                overview: '',
                symptoms: [],
                causes: [],
                whoNeeds: '',
                treatmentApproach: '',
                benefits: [],
                whatToExpect: '',
                sessionFrequency: '',
                imageUrl: BRAND_ASSETS.orthopedic,
                active: true,
                featured: false,
                order: services.length + 1,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Service
          </button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {services.map((s) => (
            <div key={s.id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-[#00285E] truncate">{s.title}</p>
                <p className="text-xs text-[#64748B] truncate">
                  {s.category} · /{s.slug} · {s.active ? 'Published' : 'Hidden'}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setEditing({ ...s })}
                  className="text-xs font-semibold text-[#00285E] hover:text-[#FF6B00]"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete('services', s.id, 'Service')}
                  className="text-[#94A3B8] hover:text-[#DC2626]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const title = String(editing.title || '').trim();
                const slug = String(editing.slug || '').trim() || slugify(title);
                handleSave('services', 'Service', {
                  ...editing,
                  id: String(editing.id || slug),
                  slug,
                  title,
                  symptoms: toList(editing.symptomsText ?? editing.symptoms),
                  causes: toList(editing.causesText ?? editing.causes),
                  benefits: toList(editing.benefitsText ?? editing.benefits),
                  order: Number(editing.order) || 1,
                });
              }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#00285E]">Service Editor</h2>
                <button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Title *</label>
                  <input required className={inputCls} value={String(editing.title || '')} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} />
                </div>
                <div>
                  <label className={labelCls}>Slug *</label>
                  <input required className={inputCls} value={String(editing.slug || '')} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} />
                </div>
                <div>
                  <label className={labelCls}>Category *</label>
                  <input required className={inputCls} value={String(editing.category || '')} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Image URL</label>
                  <input className={inputCls} value={String(editing.imageUrl || '')} onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })} />
                </div>
              </div>
              <div>
                <label className={labelCls}>Short Description *</label>
                <input required className={inputCls} value={String(editing.shortDescription || '')} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Overview</label>
                <textarea rows={3} className={inputCls} value={String(editing.overview || '')} onChange={(e) => setEditing({ ...editing, overview: e.target.value })} />
              </div>
              <div>
                <label className={labelCls}>Treatment Approach</label>
                <textarea rows={2} className={inputCls} value={String(editing.treatmentApproach || '')} onChange={(e) => setEditing({ ...editing, treatmentApproach: e.target.value })} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Symptoms (one per line)</label>
                  <textarea rows={3} className={inputCls} defaultValue={toList(editing.symptoms).join('\n')} onChange={(e) => setEditing({ ...editing, symptomsText: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Benefits (one per line)</label>
                  <textarea rows={3} className={inputCls} defaultValue={toList(editing.benefits).join('\n')} onChange={(e) => setEditing({ ...editing, benefitsText: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Who Needs This</label>
                  <input className={inputCls} value={String(editing.whoNeeds || '')} onChange={(e) => setEditing({ ...editing, whoNeeds: e.target.value })} />
                </div>
                <div>
                  <label className={labelCls}>Session Frequency</label>
                  <input className={inputCls} value={String(editing.sessionFrequency || '')} onChange={(e) => setEditing({ ...editing, sessionFrequency: e.target.value })} />
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(editing.active)} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Published</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(editing.featured)} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured on Home</label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border border-[#CBD5E1] text-sm font-semibold">Cancel</button>
                <button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-[#00285E] text-white text-sm font-semibold">Save Service</button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Conditions ----------------
  if (tab === 'conditions') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-[#00285E]">Conditions CMS</h1>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: '',
                title: '',
                slug: '',
                category: 'Pain-related conditions',
                overview: '',
                symptoms: [],
                causes: [],
                howPhysioHelps: '',
                treatmentApproaches: [],
                rehabilitationInfo: '',
                imageUrl: BRAND_ASSETS.orthopedic,
                active: true,
                order: conditions.length + 1,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Condition
          </button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {conditions.map((c) => (
            <div key={c.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#00285E]">{c.title}</p>
                <p className="text-xs text-[#64748B]">{c.category} · {c.active ? 'Active' : 'Hidden'}</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setEditing({ ...c })} className="text-xs font-semibold text-[#00285E] hover:text-[#FF6B00]">Edit</button>
                <button type="button" onClick={() => handleDelete('conditions', c.id, 'Condition')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const title = String(editing.title || '').trim();
                const slug = String(editing.slug || '').trim() || slugify(title);
                handleSave('conditions', 'Condition', {
                  ...editing,
                  id: String(editing.id || slug),
                  slug,
                  title,
                  symptoms: toList(editing.symptomsText ?? editing.symptoms),
                  causes: toList(editing.causesText ?? editing.causes),
                  treatmentApproaches: toList(editing.approachesText ?? editing.treatmentApproaches),
                });
              }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between"><h2 className="text-lg font-bold text-[#00285E]">Condition Editor</h2><button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5" /></button></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Title *</label><input required className={inputCls} value={String(editing.title || '')} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} /></div>
                <div><label className={labelCls}>Category *</label><input required className={inputCls} value={String(editing.category || '')} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></div>
              </div>
              <div><label className={labelCls}>Overview *</label><textarea required rows={3} className={inputCls} value={String(editing.overview || '')} onChange={(e) => setEditing({ ...editing, overview: e.target.value })} /></div>
              <div><label className={labelCls}>How Physiotherapy Helps</label><textarea rows={2} className={inputCls} value={String(editing.howPhysioHelps || '')} onChange={(e) => setEditing({ ...editing, howPhysioHelps: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Symptoms (one per line)</label><textarea rows={3} className={inputCls} defaultValue={toList(editing.symptoms).join('\n')} onChange={(e) => setEditing({ ...editing, symptomsText: e.target.value })} /></div>
                <div><label className={labelCls}>Treatment Approaches (one per line)</label><textarea rows={3} className={inputCls} defaultValue={toList(editing.treatmentApproaches).join('\n')} onChange={(e) => setEditing({ ...editing, approachesText: e.target.value })} /></div>
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(editing.active)} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border text-sm">Cancel</button><button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-[#00285E] text-white text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Therapists ----------------
  if (tab === 'therapists') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-[#00285E]">Therapists & Doctors</h1>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: '',
                name: '',
                slug: '',
                designation: 'Senior Physiotherapist',
                qualification: 'BPT, MPT',
                experience: '5+ Years',
                specialization: '',
                biography: '',
                philosophy: '',
                languages: ['English'],
                areasOfExpertise: [],
                consultationTimings: 'Mon – Sat · 9:00 AM – 6:00 PM',
                imageUrl: BRAND_ASSETS.gautham,
                active: true,
                order: therapists.length + 1,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Therapist
          </button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {therapists.map((t) => (
            <div key={t.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#00285E]">{t.name}</p>
                <p className="text-xs text-[#64748B]">{t.designation} · {t.qualification} · {t.active ? 'Active' : 'Inactive'}</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setEditing({ ...t })} className="text-xs font-semibold text-[#00285E] hover:text-[#FF6B00]">Edit</button>
                <button type="button" onClick={() => handleDelete('therapists', t.id, 'Therapist')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const name = String(editing.name || '').trim();
                const slug = String(editing.slug || '').trim() || slugify(name);
                handleSave('therapists', 'Therapist', {
                  ...editing,
                  id: String(editing.id || slug),
                  slug,
                  name,
                  languages: toList(editing.langText ?? editing.languages),
                  areasOfExpertise: toList(editing.expText ?? editing.areasOfExpertise),
                });
              }}
              className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between"><h2 className="text-lg font-bold text-[#00285E]">Therapist Profile</h2><button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5" /></button></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Full Name *</label><input required className={inputCls} value={String(editing.name || '')} onChange={(e) => setEditing({ ...editing, name: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} /></div>
                <div><label className={labelCls}>Designation *</label><input required className={inputCls} value={String(editing.designation || '')} onChange={(e) => setEditing({ ...editing, designation: e.target.value })} /></div>
                <div><label className={labelCls}>Qualification *</label><input required className={inputCls} value={String(editing.qualification || '')} onChange={(e) => setEditing({ ...editing, qualification: e.target.value })} /></div>
                <div><label className={labelCls}>Experience</label><input className={inputCls} value={String(editing.experience || '')} onChange={(e) => setEditing({ ...editing, experience: e.target.value })} /></div>
                <div><label className={labelCls}>Specialization</label><input className={inputCls} value={String(editing.specialization || '')} onChange={(e) => setEditing({ ...editing, specialization: e.target.value })} /></div>
                <div><label className={labelCls}>Photo URL</label><input className={inputCls} value={String(editing.imageUrl || '')} onChange={(e) => setEditing({ ...editing, imageUrl: e.target.value })} /></div>
              </div>
              <div><label className={labelCls}>Consultation Timings</label><input className={inputCls} value={String(editing.consultationTimings || '')} onChange={(e) => setEditing({ ...editing, consultationTimings: e.target.value })} /></div>
              <div><label className={labelCls}>Biography</label><textarea rows={3} className={inputCls} value={String(editing.biography || '')} onChange={(e) => setEditing({ ...editing, biography: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Languages (one per line)</label><textarea rows={2} className={inputCls} defaultValue={toList(editing.languages).join('\n')} onChange={(e) => setEditing({ ...editing, langText: e.target.value })} /></div>
                <div><label className={labelCls}>Areas of Expertise (one per line)</label><textarea rows={2} className={inputCls} defaultValue={toList(editing.areasOfExpertise).join('\n')} onChange={(e) => setEditing({ ...editing, expText: e.target.value })} /></div>
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(editing.active)} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active on Website & Booking</label>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border text-sm">Cancel</button><button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-[#00285E] text-white text-sm font-semibold">Save Profile</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Blogs CMS with Rich Text Editor & SEO ----------------
  if (tab === 'blogs') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#00285E]">Blog CMS</h1>
            <p className="text-sm text-[#64748B]">Create rich-formatted articles with SEO metadata, drafts, and publishing.</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setEditing({
                id: '',
                title: '',
                slug: '',
                shortDescription: '',
                content: '<p>Write your physiotherapy article here...</p>',
                featuredImage: BRAND_ASSETS.hero,
                author: therapists[0]?.name || 'Dr. Gautham Srinivas',
                authorRole: therapists[0]?.designation || 'Chief Physiotherapist',
                category: 'Physiotherapy',
                tags: [],
                seoTitle: '',
                seoDescription: '',
                focusKeyword: '',
                publishDate: new Date().toISOString().slice(0, 10),
                readingTime: '4 min read',
                status: 'Draft',
                featured: false,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"
          >
            <Plus className="w-4 h-4" /> New Article
          </button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {blogs.map((b) => (
            <div key={b.id} className="p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-semibold text-[#00285E] truncate">{b.title}</p>
                <p className="text-xs text-[#64748B]">
                  {b.category} · {b.publishDate} · <strong className={b.status === 'Published' ? 'text-[#15803D]' : 'text-[#EA5800]'}>{b.status}</strong>
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button type="button" onClick={() => setEditing({ ...b })} className="text-xs font-semibold text-[#00285E] hover:text-[#FF6B00]">Edit</button>
                <button type="button" onClick={() => handleDelete('blogs', b.id, 'Blog Post')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const title = String(editing.title || '').trim();
                const slug = String(editing.slug || '').trim() || slugify(title);
                handleSave('blogs', 'Blog Post', {
                  ...editing,
                  id: String(editing.id || slug),
                  slug,
                  title,
                  tags: typeof editing.tagsText === 'string' ? editing.tagsText.split(',').map((t) => t.trim()).filter(Boolean) : toList(editing.tags),
                });
              }}
              className="bg-white rounded-2xl max-w-4xl w-full p-6 space-y-4 max-h-[92vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-bold text-[#00285E]">Article Editor</h2>
                <button type="button" onClick={() => setEditing(null)}><X className="w-5 h-5" /></button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div><label className={labelCls}>Title *</label><input required className={inputCls} value={String(editing.title || '')} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: editing.id ? editing.slug : slugify(e.target.value) })} /></div>
                <div><label className={labelCls}>Slug *</label><input required className={inputCls} value={String(editing.slug || '')} onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })} /></div>
                <div>
                  <label className={labelCls}>Category</label>
                  <select className={inputCls} value={String(editing.category || 'Physiotherapy')} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                    {['Physiotherapy', 'Pain Management', 'Sports Injury', 'Rehabilitation', 'Exercise', 'Posture', 'Wellness', 'Patient Education'].map((c) => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Publish Status</label>
                  <select className={inputCls} value={String(editing.status || 'Draft')} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                    <option value="Draft">Draft</option>
                    <option value="Published">Published</option>
                  </select>
                </div>
                <div><label className={labelCls}>Featured Image URL</label><input className={inputCls} value={String(editing.featuredImage || '')} onChange={(e) => setEditing({ ...editing, featuredImage: e.target.value })} /></div>
                <div><label className={labelCls}>Tags (comma-separated)</label><input className={inputCls} defaultValue={toList(editing.tags).join(', ')} onChange={(e) => setEditing({ ...editing, tagsText: e.target.value })} /></div>
              </div>
              <div><label className={labelCls}>Short Description *</label><input required className={inputCls} value={String(editing.shortDescription || '')} onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })} /></div>
              <div>
                <label className={labelCls}>Article Content</label>
                <RichTextEditor value={String(editing.content || '')} onChange={(html) => setEditing({ ...editing, content: html })} />
              </div>
              <div className="p-4 bg-[#F4F7FB] rounded-xl grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div><label className={labelCls}>SEO Title</label><input className={inputCls} value={String(editing.seoTitle || '')} onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })} /></div>
                <div><label className={labelCls}>SEO Description</label><input className={inputCls} value={String(editing.seoDescription || '')} onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })} /></div>
                <div><label className={labelCls}>Focus Keyword</label><input className={inputCls} value={String(editing.focusKeyword || '')} onChange={(e) => setEditing({ ...editing, focusKeyword: e.target.value })} /></div>
              </div>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(editing.featured)} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Feature on Blog page</label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg border text-sm">Cancel</button>
                <button type="submit" disabled={saving} className="px-5 py-2 rounded-lg bg-[#00285E] text-white text-sm font-semibold">
                  {editing.status === 'Published' ? 'Publish Article' : 'Save Draft'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Testimonials ----------------
  if (tab === 'testimonials') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#00285E]">Testimonials</h1>
            <p className="text-sm text-[#64748B]">Add and approve verified patient feedback only.</p>
          </div>
          <button type="button" onClick={() => setEditing({ id: '', patientName: '', rating: 5, content: '', service: '', approved: true, published: true })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Review</button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border border-[#CBD5E1] text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {testimonials.length === 0 ? (
            <p className="p-10 text-center text-sm text-[#64748B]">No patient testimonials added yet.</p>
          ) : (
            testimonials.map((t) => (
              <div key={t.id} className="p-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-[#00285E]">{t.patientName} · {t.rating}/5 {t.service ? `· ${t.service}` : ''}</p>
                  <p className="text-sm text-[#475569] mt-1">{t.content}</p>
                  <p className="text-xs text-[#64748B] mt-1">{t.approved && t.published ? 'Approved & Published' : 'Hidden / Draft'}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <button type="button" onClick={() => setEditing({ ...t })} className="text-xs font-semibold text-[#00285E]">Edit</button>
                  <button type="button" onClick={() => handleDelete('testimonials', t.id, 'Testimonial')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))
          )}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSave('testimonials', 'Testimonial', { ...editing, rating: Number(editing.rating) || 5 }); }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#00285E]">Testimonial Editor</h2>
              <input required placeholder="Patient Name" className={inputCls} value={String(editing.patientName || '')} onChange={(e) => setEditing({ ...editing, patientName: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input type="number" min={1} max={5} className={inputCls} value={Number(editing.rating) || 5} onChange={(e) => setEditing({ ...editing, rating: Number(e.target.value) })} />
                <input placeholder="Service / Treatment" className={inputCls} value={String(editing.service || '')} onChange={(e) => setEditing({ ...editing, service: e.target.value })} />
              </div>
              <textarea required rows={4} placeholder="Verified patient testimonial..." className={inputCls} value={String(editing.content || '')} onChange={(e) => setEditing({ ...editing, content: e.target.value })} />
              <div className="flex gap-5 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(editing.approved)} onChange={(e) => setEditing({ ...editing, approved: e.target.checked })} /> Approved</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(editing.published)} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} /> Published</label>
              </div>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Simple Collection Managers (Gallery, FAQs, Packages, Home Areas, Media) ----------------
  if (tab === 'gallery') {
    return (
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#00285E]">Gallery Manager</h1>
          <button type="button" onClick={() => setEditing({ id: '', title: '', category: 'Clinic', mediaType: 'image', mediaUrl: BRAND_ASSETS.interior, order: gallery.length + 1, published: true })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Media</button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.map((g) => (
            <div key={g.id} className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <div className="aspect-[4/3] bg-[#E7EEF7]">
                {g.mediaType === 'video' ? <video src={g.mediaUrl} className="w-full h-full object-cover" /> : <img src={g.mediaUrl} alt={g.title} className="w-full h-full object-cover" />}
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#00285E] truncate">{g.title}</p>
                  <p className="text-xs text-[#64748B]">{g.category}</p>
                </div>
                <button type="button" onClick={() => handleDelete('gallery', g.id, 'Gallery Item')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSave('gallery', 'Gallery Item', { ...editing, order: Number(editing.order) || 1 }); }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#00285E]">Add Gallery Item</h2>
              <input required placeholder="Title" className={inputCls} value={String(editing.title || '')} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <select className={inputCls} value={String(editing.category || 'Clinic')} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                  {['Clinic', 'Equipment', 'Therapy', 'Exercises', 'Team', 'Facilities'].map((c) => <option key={c}>{c}</option>)}
                </select>
                <select className={inputCls} value={String(editing.mediaType || 'image')} onChange={(e) => setEditing({ ...editing, mediaType: e.target.value })}>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>
              <input required placeholder="Media URL" className={inputCls} value={String(editing.mediaUrl || '')} onChange={(e) => setEditing({ ...editing, mediaUrl: e.target.value })} />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  if (tab === 'faqs') {
    return (
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#00285E]">FAQ Manager</h1>
          <button type="button" onClick={() => setEditing({ id: '', question: '', answer: '', category: 'Appointments', order: faqs.length + 1, active: true })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add FAQ</button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {faqs.map((f) => (
            <div key={f.id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#EA5800]">{f.category}</p>
                <p className="font-semibold text-[#00285E]">{f.question}</p>
                <p className="text-sm text-[#64748B] mt-1">{f.answer}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button type="button" onClick={() => setEditing({ ...f })} className="text-xs font-semibold text-[#00285E]">Edit</button>
                <button type="button" onClick={() => handleDelete('faqs', f.id, 'FAQ')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSave('faqs', 'FAQ', { ...editing, order: Number(editing.order) || 1 }); }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#00285E]">FAQ Editor</h2>
              <input required placeholder="Question" className={inputCls} value={String(editing.question || '')} onChange={(e) => setEditing({ ...editing, question: e.target.value })} />
              <textarea required rows={4} placeholder="Answer" className={inputCls} value={String(editing.answer || '')} onChange={(e) => setEditing({ ...editing, answer: e.target.value })} />
              <input placeholder="Category" className={inputCls} value={String(editing.category || '')} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(editing.active)} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  if (tab === 'packages') {
    return (
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#00285E]">Care Packages & Pricing</h1>
          <button type="button" onClick={() => setEditing({ id: '', name: '', description: '', price: 800, currency: 'INR', sessions: '1 Session', validity: 'Single Visit', features: [], active: true, order: packages.length + 1 })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Package</button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {packages.map((p) => (
            <div key={p.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#00285E]">{p.name}</p>
                <p className="text-xs text-[#64748B] tabular-nums">{p.currency} {p.price} · {p.sessions} · {p.validity}</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setEditing({ ...p })} className="text-xs font-semibold text-[#00285E]">Edit</button>
                <button type="button" onClick={() => handleDelete('packages', p.id, 'Package')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSave('packages', 'Package', { ...editing, price: Number(editing.price) || 0, features: toList(editing.featText ?? editing.features), order: Number(editing.order) || 1 }); }} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#00285E]">Package Editor</h2>
              <input required placeholder="Package Name" className={inputCls} value={String(editing.name || '')} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <textarea required rows={2} placeholder="Description" className={inputCls} value={String(editing.description || '')} onChange={(e) => setEditing({ ...editing, description: e.target.value })} />
              <div className="grid grid-cols-2 gap-3">
                <input required type="number" min={0} placeholder="Price" className={inputCls} value={Number(editing.price) || 0} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} />
                <input required placeholder="Currency (INR)" className={inputCls} value={String(editing.currency || 'INR')} onChange={(e) => setEditing({ ...editing, currency: e.target.value })} />
                <input required placeholder="Sessions" className={inputCls} value={String(editing.sessions || '')} onChange={(e) => setEditing({ ...editing, sessions: e.target.value })} />
                <input placeholder="Validity" className={inputCls} value={String(editing.validity || '')} onChange={(e) => setEditing({ ...editing, validity: e.target.value })} />
              </div>
              <textarea rows={3} placeholder="Features (one per line)" className={inputCls} defaultValue={toList(editing.features).join('\n')} onChange={(e) => setEditing({ ...editing, featText: e.target.value })} />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(editing.active)} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} /> Active</label>
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  if (tab === 'home_areas') {
    return (
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#00285E]">Home Physiotherapy Areas</h1>
          <button type="button" onClick={() => setEditing({ id: '', name: '', city: 'Bengaluru', travelNote: '', active: true })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Add Area</button>
        </div>
        {notice && <div className="p-3 rounded-xl bg-[#F4F7FB] border text-sm text-[#00285E]">{notice}</div>}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-[#F1F5F9]">
          {homeAreas.map((a) => (
            <div key={a.id} className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-[#00285E]">{a.name}</p>
                <p className="text-xs text-[#64748B]">{a.city} · {a.travelNote}</p>
              </div>
              <button type="button" onClick={() => handleDelete('home_visit_areas', a.id, 'Area')} className="text-[#94A3B8] hover:text-[#DC2626]"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
        {editing && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <form onSubmit={(e) => { e.preventDefault(); handleSave('home_visit_areas', 'Area', editing); }} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#00285E]">Add Service Area</h2>
              <input required placeholder="Neighborhood / Area Name" className={inputCls} value={String(editing.name || '')} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <input required placeholder="City" className={inputCls} value={String(editing.city || '')} onChange={(e) => setEditing({ ...editing, city: e.target.value })} />
              <input placeholder="Availability note" className={inputCls} value={String(editing.travelNote || '')} onChange={(e) => setEditing({ ...editing, travelNote: e.target.value })} />
              <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // ---------------- Media Library ----------------
  const builtInMedia: MediaAsset[] = [
    { id: 'brand-logo', title: 'Official Clinic Logo', url: BRAND_ASSETS.logo, type: 'image', folder: 'Brand' },
    { id: 'brand-hero', title: 'Hero Physiotherapy Studio', url: BRAND_ASSETS.hero, type: 'image', folder: 'Clinic' },
    { id: 'brand-ortho', title: 'Orthopedic Manual Therapy', url: BRAND_ASSETS.orthopedic, type: 'image', folder: 'Services' },
    { id: 'brand-sports', title: 'Sports Rehab Session', url: BRAND_ASSETS.sports, type: 'image', folder: 'Services' },
    { id: 'brand-interior', title: 'Clinic Interior Floor', url: BRAND_ASSETS.interior, type: 'image', folder: 'Clinic' },
    { id: 'brand-gautham', title: 'Dr. Gautham Srinivas Portrait', url: BRAND_ASSETS.gautham, type: 'image', folder: 'Team' },
    { id: 'brand-home', title: 'Home Physiotherapy Care', url: BRAND_ASSETS.homeVisit, type: 'image', folder: 'Services' },
  ];
  const allMedia = [...builtInMedia, ...media];

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#00285E]">Media Library</h1>
          <p className="text-sm text-[#64748B]">Copy URLs directly into services, blogs, gallery, and therapist profiles.</p>
        </div>
        <button type="button" onClick={() => setEditing({ id: '', title: '', url: '', type: 'image', folder: 'Uploads' })} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B00] text-white text-sm font-semibold"><Plus className="w-4 h-4" /> Register Asset URL</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {allMedia.map((m) => (
          <div key={m.id} className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden flex flex-col">
            <div className="aspect-[4/3] bg-[#F4F7FB] overflow-hidden flex items-center justify-center p-1">
              <img src={m.url} alt={m.title} className="w-full h-full object-contain rounded-lg" />
            </div>
            <div className="p-3 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#00285E] truncate">{m.title}</span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(m.url);
                  setCopiedUrl(m.id);
                  setTimeout(() => setCopiedUrl(''), 1500);
                }}
                className="inline-flex items-center gap-1 text-[#EA5800] font-semibold shrink-0"
              >
                {copiedUrl === m.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedUrl === m.id ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        ))}
      </div>
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <form onSubmit={(e) => { e.preventDefault(); handleSave('media', 'Media Asset', editing); }} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#00285E]">Register Media Asset</h2>
            <input required placeholder="Title" className={inputCls} value={String(editing.title || '')} onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
            <input required placeholder="Image / Video URL" className={inputCls} value={String(editing.url || '')} onChange={(e) => setEditing({ ...editing, url: e.target.value })} />
            <select className={inputCls} value={String(editing.type || 'image')} onChange={(e) => setEditing({ ...editing, type: e.target.value })}>
              <option value="image">Image</option>
              <option value="video">Video</option>
            </select>
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button><button type="submit" className="px-5 py-2 bg-[#00285E] text-white rounded-lg text-sm font-semibold">Save</button></div>
          </form>
        </div>
      )}
    </div>
  );
};
