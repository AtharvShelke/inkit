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
  Clock,
  CheckCircle2,
  AlertCircle,
  PlusCircle,
  ExternalLink,
  ShieldCheck,
  HeartHandshake,
} from 'lucide-react';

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
      subtext: 'Migrated from live site',
      icon: FileText,
      href: '/admin/blogs',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Case Studies',
      count: caseStudyCount,
      subtext: 'Verified client projects',
      icon: Briefcase,
      href: '/admin/case-studies',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      title: 'Photo Collections',
      count: galleryCount,
      subtext: 'Albums & culture items',
      icon: ImageIcon,
      href: '/admin/gallery',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
    {
      title: 'Life at INKIT Events',
      count: lifeCount,
      subtext: 'Celebrations & hackathons',
      icon: HeartHandshake,
      href: '/admin/life-at-inkit',
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
    },
    {
      title: 'Media Library Assets',
      count: mediaCount,
      subtext: 'Local files & SHA-256 hashes',
      icon: FolderOpen,
      href: '/admin/media',
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      title: 'Inquiries & Bookings',
      count: inquiriesCount + consultationsCount,
      subtext: `${inquiriesCount} Inquiries, ${consultationsCount} Bookings`,
      icon: Inbox,
      href: '/admin/leads',
      color: 'text-teal-600',
      bgColor: 'bg-teal-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {session.user.name}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            INK IT Solutions Corporate Website & Digital Asset Management System
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/blogs/new"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            New Post
          </Link>
          <Link
            href="/admin/analytics"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors shadow-xs"
          >
            <TrendingUp className="w-4 h-4 text-teal-600" />
            Visitor Analytics
          </Link>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-slate-300 hover:shadow-sm transition-all group relative"
            >
              <div className="flex items-center justify-between mb-3">
                <span className={`p-2.5 rounded-lg ${card.bgColor} ${card.color}`}>
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-slate-300 group-hover:text-slate-500 transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">{card.count}</p>
              <p className="text-sm font-semibold text-slate-700 mt-0.5">{card.title}</p>
              <p className="text-xs text-slate-400 mt-1">{card.subtext}</p>
            </Link>
          );
        })}
      </div>

      {/* Two Column Section: Quick Actions & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Inquiries List (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Recent Inquiries & Consultations</h2>
              <p className="text-xs text-slate-500">Latest business inquiries submitted through public forms</p>
            </div>
            <Link
              href="/admin/leads"
              className="text-xs font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100 mt-2">
            {recentInquiries.length === 0 && recentConsultations.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                No inquiries submitted yet. Testing forms on public pages will populate this list.
              </div>
            ) : (
              <>
                {recentInquiries.map((inq) => (
                  <div key={inq.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900 truncate">{inq.name}</span>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          Contact Form
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {inq.company ? `${inq.company} • ` : ''}{inq.email}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                        {inq.status}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
                {recentConsultations.map((cons) => (
                  <div key={cons.id} className="py-3 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm text-slate-900 truncate">{cons.name}</span>
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-teal-50 text-teal-700">
                          {cons.solutionArea}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {cons.company} • {cons.email}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block text-[11px] font-semibold px-2 py-0.5 rounded-md bg-teal-50 text-teal-700 border border-teal-200/60">
                        {cons.status}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        {new Date(cons.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Quick Launch & System Health (1 col) */}
        <div className="space-y-6">
          {/* Quick Actions Panel */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 mb-3">Quick Actions</h2>
            <div className="space-y-2">
              <Link
                href="/admin/blogs/new"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-teal-200 hover:bg-teal-50/40 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-teal-600" />
                  Publish New Blog
                </span>
                <PlusCircle className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/admin/case-studies/new"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-teal-200 hover:bg-teal-50/40 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-teal-600" />
                  Add Case Study
                </span>
                <PlusCircle className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/admin/media"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-teal-200 hover:bg-teal-50/40 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <FolderOpen className="w-4 h-4 text-teal-600" />
                  Upload Media Assets
                </span>
                <PlusCircle className="w-3.5 h-3.5 text-slate-400" />
              </Link>
              <Link
                href="/admin/analytics"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-teal-200 hover:bg-teal-50/40 text-xs font-semibold text-slate-700 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal-600" />
                  View Traffic Analytics
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            </div>
          </div>

          {/* System & Architecture Status */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Infrastructure Status
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Database Engine</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Neon PostgreSQL
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Media Storage</span>
                <span className="font-semibold text-slate-800">Local Verified ({mediaCount})</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">Analytics Ingestion</span>
                <span className="font-semibold text-emerald-600">Active (First-Party)</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-500">Active Session</span>
                <span className="font-semibold text-slate-800">{session.user.role}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
