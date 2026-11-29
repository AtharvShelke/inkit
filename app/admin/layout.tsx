'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  BarChart3,
  FileText,
  Briefcase,
  Image as ImageIcon,
  HeartHandshake,
  Layers,
  Quote,
  FolderOpen,
  Inbox,
  Settings,
  LogOut,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Search,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface NavItem {
  section?: string;
  label?: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { section: 'Core' },
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Analytics & BI', href: '/admin/analytics', icon: BarChart3 },
  { section: 'Editorial Content' },
  { label: 'Blogs & Insights', href: '/admin/blogs', icon: FileText },
  { label: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
  { label: 'Photo Gallery', href: '/admin/gallery', icon: ImageIcon },
  { label: 'Life at INKIT', href: '/admin/life-at-inkit', icon: HeartHandshake },
  { label: 'Services', href: '/admin/services', icon: Layers },
  { label: 'Testimonials', href: '/admin/testimonials', icon: Quote },
  { label: 'Testimonials', href: '/admin/testimonials', icon: Quote },
  { section: 'Operations & Media' },
  { label: 'Recruitment & Careers', href: '/admin/careers', icon: UserCheck },
  { label: 'Media Library', href: '/admin/media', icon: FolderOpen },
  { label: 'Leads & Inquiries', href: '/admin/leads', icon: Inbox },
  { label: 'Site Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) {
      return;
    }

    let isMounted = true;
    async function checkAuth() {
      try {
        const res = await fetch('/api/admin/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (isMounted) setUser(data.user);
        } else {
          router.replace('/admin/login');
        }
      } catch {
        router.replace('/admin/login');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    checkAuth();
    return () => {
      isMounted = false;
    };
  }, [isLoginPage, router]);

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch {}
  };

  // Login page layout without sidebar
  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased">
        {children}
      </div>
    );
  }

  // Loading spinner during auth validation
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center text-slate-600 font-sans">
        <div className="w-8 h-8 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-xs font-medium tracking-wide text-slate-500">Authenticating secure administrative session…</p>
      </div>
    );
  }

  const currentSectionName = (() => {
    if (pathname === '/admin') return 'Overview';
    const found = NAV_ITEMS.find((item) => item.href && pathname.startsWith(item.href) && item.href !== '/admin');
    if (found?.label) return found.label;
    return pathname.replace('/admin/', '').replace('-', ' ');
  })();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex font-sans antialiased">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/30 z-40 lg:hidden backdrop-blur-2xs transition-opacity"
        />
      )}

      {/* Stripe-style Compact Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-60 bg-white border-r border-slate-200/80 flex flex-col transition-transform duration-150 ease-out lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Workspace / Org Switcher */}
        <div className="h-12 border-b border-slate-200/80 flex items-center justify-between px-3.5 bg-slate-50/40">
          <Link href="/admin" className="flex items-center min-w-0 hover:opacity-90 transition-opacity">
            <Image
              src="/brand/logo.svg"
              alt="INK IT Solutions"
              width={124}
              height={30}
              priority
              unoptimized
              className="h-7 w-auto object-contain"
            />
          </Link>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:text-slate-600 rounded"
              aria-label="Close sidebar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Compact Quick Filter / Search */}
        <div className="px-3 pt-2.5 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
            <input
              type="text"
              placeholder="Jump to…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-2 py-1 text-xs border border-slate-200 rounded-md bg-slate-50/70 focus:bg-white text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#22A9A2] transition-colors"
            />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
          {NAV_ITEMS.filter((item) => {
            if (!searchQuery) return true;
            if (item.section) return false;
            return item.label?.toLowerCase().includes(searchQuery.toLowerCase());
          }).map((item, idx) => {
            if (item.section) {
              return (
                <div key={idx} className="pt-3 pb-1 px-2.5 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {item.section}
                </div>
              );
            }

            const Icon = item.icon!;
            const isActive = item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href!);

            return (
              <Link
                key={item.href}
                href={item.href!}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#22A9A2]' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Compact User Footer */}
        <div className="p-2.5 border-t border-slate-200/80 bg-slate-50/50">
          <div className="flex items-center justify-between px-1.5 py-1">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-full bg-slate-200 text-slate-700 font-semibold text-xs flex items-center justify-center shrink-0">
                {user?.name?.slice(0, 2).toUpperCase() || 'AD'}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-900 truncate leading-tight">{user?.name || 'Admin User'}</p>
                <p className="text-xs text-slate-500 truncate leading-tight capitalize">{user?.role?.toLowerCase().replace('_', ' ') || 'Admin'}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-200/60 text-xs text-slate-500 px-1.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 hover:text-[#22A9A2] font-medium transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Public site</span>
            </Link>
            <span className="inline-flex items-center gap-1 font-mono text-emerald-600">
              <CheckCircle2 className="w-3 h-3" />
              synced
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        {/* Compact Stripe-like Top Bar */}
        <header className="h-12 bg-white/95 backdrop-blur-xs border-b border-slate-200/80 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-slate-500 hover:text-slate-800 rounded hover:bg-slate-100"
              aria-label="Open sidebar"
            >
              <Menu className="w-4 h-4" />
            </button>
            <nav className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
              <Link href="/admin" className="hover:text-slate-900 transition-colors">
                Admin
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />
              <span className="font-semibold text-slate-900 truncate capitalize">
                {currentSectionName}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition-colors shadow-2xs"
            >
              <ExternalLink className="w-3 h-3 text-slate-500" />
              <span>Preview</span>
            </Link>
            <div className="h-3.5 w-px bg-slate-200 hidden sm:block" />
            <div className="flex items-center gap-1.5 font-mono text-xs text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span className="hidden md:inline truncate max-w-[200px]">{user?.email}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-5 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
