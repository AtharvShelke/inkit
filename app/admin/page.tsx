import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSessionFromCookies } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import {
  FileText,
  Briefcase,
  Image as ImageIcon,
  FolderOpen,
  Inbox,
  ArrowUpRight,
  TrendingUp,
  PlusCircle,
  ExternalLink,
  ShieldCheck,
  HeartHandshake,
  ChevronRight,
  Layers,
  Database,
  Activity,
} from 'lucide-react';

export const instant = false;

export default async function AdminDashboardPage() {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    redirect('/admin/login');
  }

  // Gracefully fetch summary metrics
  let blogCount = 0;
  let caseStudyCount = 0;
  let galleryCount = 0;
  let lifeCount = 0;
  let mediaCount = 0;
  let inquiriesCount = 0;
  let consultationsCount = 0;
  let recentInquiries: any[] = [];
  let recentConsultations: any[] = [];

  try {
    const [
      bCount,
      csCount,
      gCount,
      lCount,
      mCount,
      inqCount,
      consCount,
      latestInq,
      latestCons,
    ] = await Promise.all([
      prisma.blogPost.count(),
      prisma.caseStudy.count(),
      prisma.galleryItem.count(),
      prisma.lifeAtInkit.count(),
      prisma.mediaAsset.count(),
      prisma.contactInquiry.count(),
      prisma.consultationBooking.count(),
      prisma.contactInquiry.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.consultationBooking.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    blogCount = bCount;
    caseStudyCount = csCount;
    galleryCount = gCount;
    lifeCount = lCount;
    mediaCount = mCount;
    inquiriesCount = inqCount;
    consultationsCount = consCount;
    recentInquiries = latestInq;
    recentConsultations = latestCons;
  } catch (err) {
    console.error('Error fetching dashboard counts:', err);
  }

  const statCards = [
    {
      title: 'Blogs & Insights',
      count: blogCount,
      subtext: 'Thought leadership',
      icon: FileText,
      href: '/admin/blogs',
    },
    {
      title: 'Case Studies',
      count: caseStudyCount,
      subtext: 'Client benchmarks',
      icon: Briefcase,
      href: '/admin/case-studies',
    },
    {
      title: 'Photo Collections',
      count: galleryCount,
      subtext: 'Albums & culture',
      icon: ImageIcon,
      href: '/admin/gallery',
    },
    {
      title: 'Life at INKIT',
      count: lifeCount,
      subtext: 'Team events',
      icon: HeartHandshake,
      href: '/admin/life-at-inkit',
    },
    {
      title: 'Media Assets',
      count: mediaCount,
      subtext: 'Verified storage',
      icon: FolderOpen,
      href: '/admin/media',
    },
    {
      title: 'Inquiries & Leads',
      count: inquiriesCount + consultationsCount,
      subtext: `${inquiriesCount} Inquiries, ${consultationsCount} Bookings`,
      icon: Inbox,
      href: '/admin/leads',
    },
  ];

  // Combined and sorted recent activity
  const recentItems = [
    ...recentInquiries.map((item) => ({
      id: item.id,
      name: item.name,
      contact: item.email,
      company: item.company || '—',
      type: 'Contact Inquiry',
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      status: item.status || 'NEW',
      createdAt: item.createdAt,
    })),
    ...recentConsultations.map((item) => ({
      id: item.id,
      name: item.name,
      contact: item.email,
      company: item.company || '—',
      type: item.solutionArea || 'Consultation',
      badgeClass: 'bg-teal-50 text-teal-800 border-teal-200/70',
      status: item.status || 'CONFIRMED',
      createdAt: item.createdAt,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  return (
    <div className="space-y-5">
      {/* Stripe-style Compact Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900">
              Dashboard Overview
            </h1>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Telemetry
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time management for INKIT corporate publishing, enterprise leads, and asset infrastructure.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>New Post</span>
          </Link>
          <Link
            href="/admin/analytics"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-slate-700 bg-white border border-slate-200/80 hover:bg-slate-50 transition-colors shadow-2xs"
          >
            <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
            <span>Analytics</span>
          </Link>
        </div>
      </div>

      {/* Stripe-style High-Density KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="bg-white p-3 rounded-lg border border-slate-200/80 hover:border-slate-300 hover:shadow-2xs transition-all group block"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 truncate">{card.title}</span>
                <ArrowUpRight className="w-3 h-3 text-slate-300 group-hover:text-slate-600 transition-colors shrink-0" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-slate-900 font-mono mt-1">
                {card.count}
              </p>
              <p className="text-xs text-slate-400 mt-0.5 truncate">{card.subtext}</p>
            </Link>
          );
        })}
      </div>

      {/* Primary Content: Activity Feed & Side Intelligence */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Table: Recent Inquiries & Consultations (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200/80 flex items-center justify-between bg-slate-50/40">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Recent Inbound Inquiries
              </h2>
              <span className="text-xs font-mono px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 border border-slate-200">
                {recentItems.length}
              </span>
            </div>
            <Link
              href="/admin/leads"
              className="text-xs font-medium text-[#22A9A2] hover:text-[#1b8c86] inline-flex items-center gap-0.5"
            >
              <span>View all</span>
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {recentItems.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-400">
              No inquiries submitted yet. Forms submitted on public pages will stream into this feed.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-slate-500 font-medium">
                    <th className="py-2 px-3.5">Contact</th>
                    <th className="py-2 px-3.5 hidden sm:table-cell">Company</th>
                    <th className="py-2 px-3.5">Category</th>
                    <th className="py-2 px-3.5">Status</th>
                    <th className="py-2 px-3.5 text-right">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-2 px-3.5">
                        <p className="font-semibold text-slate-900 truncate max-w-[160px]">{item.name}</p>
                        <p className="text-xs font-mono text-slate-500 truncate max-w-[160px]">{item.contact}</p>
                      </td>
                      <td className="py-2 px-3.5 hidden sm:table-cell text-slate-600 truncate max-w-[140px]">
                        {item.company}
                      </td>
                      <td className="py-2 px-3.5">
                        <span className={`inline-block px-1.5 py-0.5 rounded text-xs font-medium border ${item.badgeClass}`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="py-2 px-3.5">
                        <span className="inline-block px-1.5 py-0.5 rounded text-xs font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                          {item.status}
                        </span>
                      </td>
                      <td className="py-2 px-3.5 text-right font-mono text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Sidebar Panel: Fast Actions & Telemetry (1 col) */}
        <div className="space-y-4">
          {/* Quick Operations */}
          <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs p-3.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2.5">
              Quick Operations
            </h2>
            <div className="space-y-1.5">
              <Link
                href="/admin/blogs/new"
                className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <span>Draft Thought Leadership Post</span>
                </span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </Link>
              <Link
                href="/admin/case-studies/new"
                className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Briefcase className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Publish Case Study</span>
                </span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </Link>
              <Link
                href="/admin/media"
                className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FolderOpen className="w-3.5 h-3.5 text-amber-600" />
                  <span>Upload Media Files</span>
                </span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </Link>
              <Link
                href="/admin/analytics"
                className="flex items-center justify-between p-2 rounded-md hover:bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Inspect Telemetry Streams</span>
                </span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </Link>
            </div>
          </div>

          {/* Infrastructure Health */}
          <div className="bg-white rounded-lg border border-slate-200/80 shadow-2xs p-3.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2.5 flex items-center justify-between">
              <span>System Telemetry</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-slate-400" />
                  PostgreSQL Engine
                </span>
                <span className="font-mono font-medium text-slate-800">Neon v16</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <FolderOpen className="w-3.5 h-3.5 text-slate-400" />
                  Storage Vault
                </span>
                <span className="font-mono font-medium text-slate-800">{mediaCount} items</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-slate-400" />
                  Telemetry Beacon
                </span>
                <span className="font-mono font-medium text-emerald-700">Healthy</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                  Session Clearance
                </span>
                <span className="font-mono text-slate-700 capitalize">{session.user.role.toLowerCase().replace('_', ' ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
