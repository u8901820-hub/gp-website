import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Bell,
  BookOpen,
  Calendar,
  CalendarDays,
  ExternalLink,
  FileText,
  HelpCircle,
  Home,
  Image as ImageIcon,
  LayoutDashboard,
  Layers,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Package,
  ScrollText,
  Settings,
  Shield,
  Stethoscope,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useClinicData } from '../../contexts/ClinicDataContext';
import { BRAND_ASSETS } from '../../data/seedData';
import type { StaffRole } from '../../types/clinic';

export type AdminModuleKey =
  | 'dashboard'
  | 'appointments'
  | 'calendar'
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
  | 'website_content'
  | 'media'
  | 'settings'
  | 'users'
  | 'audit_logs'
  | 'notifications';

interface NavEntry {
  key: AdminModuleKey;
  label: string;
  icon: React.FC<{ className?: string }>;
  allowedRoles: StaffRole[];
}

const ALL_STAFF: StaffRole[] = ['SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST', 'THERAPIST'];
const BOOKING_STAFF: StaffRole[] = ['SUPER_ADMIN', 'ADMIN', 'RECEPTIONIST'];
const CONTENT_ADMIN: StaffRole[] = ['SUPER_ADMIN', 'ADMIN'];

const SIDEBAR_ITEMS: NavEntry[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, allowedRoles: ALL_STAFF },
  { key: 'appointments', label: 'Appointments', icon: CalendarDays, allowedRoles: ALL_STAFF },
  { key: 'calendar', label: 'Calendar', icon: Calendar, allowedRoles: ALL_STAFF },
  { key: 'enquiries', label: 'Enquiries', icon: Mail, allowedRoles: BOOKING_STAFF },
  { key: 'services', label: 'Services', icon: Stethoscope, allowedRoles: CONTENT_ADMIN },
  { key: 'conditions', label: 'Conditions', icon: Activity, allowedRoles: CONTENT_ADMIN },
  { key: 'therapists', label: 'Therapists', icon: Users, allowedRoles: CONTENT_ADMIN },
  { key: 'blogs', label: 'Blog CMS', icon: BookOpen, allowedRoles: CONTENT_ADMIN },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, allowedRoles: CONTENT_ADMIN },
  { key: 'gallery', label: 'Gallery', icon: ImageIcon, allowedRoles: CONTENT_ADMIN },
  { key: 'faqs', label: 'FAQs', icon: HelpCircle, allowedRoles: CONTENT_ADMIN },
  { key: 'packages', label: 'Packages', icon: Package, allowedRoles: CONTENT_ADMIN },
  { key: 'home_areas', label: 'Home Physio Areas', icon: Home, allowedRoles: CONTENT_ADMIN },
  { key: 'website_content', label: 'Website Content', icon: FileText, allowedRoles: CONTENT_ADMIN },
  { key: 'media', label: 'Media Library', icon: Layers, allowedRoles: CONTENT_ADMIN },
  { key: 'settings', label: 'Settings & SEO', icon: Settings, allowedRoles: CONTENT_ADMIN },
  { key: 'users', label: 'Users & Roles', icon: Shield, allowedRoles: ['SUPER_ADMIN'] },
  { key: 'audit_logs', label: 'Audit Logs', icon: ScrollText, allowedRoles: CONTENT_ADMIN },
];

interface AdminLayoutProps {
  activeModule: AdminModuleKey;
  onSelectModule: (key: AdminModuleKey) => void;
  unreadNotifications: number;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeModule,
  onSelectModule,
  unreadNotifications,
  children,
}) => {
  const { user, role, logout } = useAuth();
  const { clinicSettings } = useClinicData();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleItems = SIDEBAR_ITEMS.filter((item) => role && item.allowedRoles.includes(role));
  const activeLabel =
    activeModule === 'notifications'
      ? 'Notifications'
      : SIDEBAR_ITEMS.find((i) => i.key === activeModule)?.label || 'Dashboard';

  const navContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="bg-white rounded-lg px-2.5 py-1.5">
          <img
            src={clinicSettings.logoUrl || BRAND_ASSETS.logo}
            alt={clinicSettings.clinicName}
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-white/75 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Admin sidebar" className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {visibleItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeModule === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                onSelectModule(item.key);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors text-left ${
                isActive
                  ? 'bg-[#FF6B00] text-white'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-2">
        <div className="px-3 py-2 rounded-lg bg-white/5 text-xs">
          <p className="font-semibold text-white truncate">{user?.displayName || user?.email}</p>
          <p className="text-white/60 mt-0.5">{role?.replace('_', ' ')}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/75 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F4F7FB] text-[#001D4A]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#001D4A] text-white sticky top-0 h-screen">
        {navContent}
      </aside>

      {/* Mobile Overlay Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-[#001D4A] text-white h-full shadow-xl">{navContent}</div>
          <div className="flex-1 bg-black/40" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E2E8F0] text-[#00285E]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm text-[#64748B] truncate">
              <span>Admin</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#00285E]">{activeLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectModule('notifications')}
              className="relative p-2 rounded-lg border border-[#E2E8F0] text-[#00285E] hover:bg-[#F4F7FB] transition-colors"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 min-w-[18px] h-[18px] rounded-full bg-[#FF6B00] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadNotifications}
                </span>
              )}
            </button>
            <Link
              to="/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#00285E] hover:bg-[#F4F7FB] whitespace-nowrap"
            >
              View Website
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
