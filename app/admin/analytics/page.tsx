'use client';

import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Users,
  Eye,
  Clock,
  MousePointerClick,
  Share2,
  Globe2,
  Smartphone,
  Monitor,
  Tablet,
  Calendar,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Activity,
  Layers,
  Inbox,
  Sparkles,
} from 'lucide-react';

interface AnalyticsData {
  overview: {
    totalVisitors: number;
    visitorsDelta: number;
    totalSessions: number;
    sessionsDelta: number;
    totalPageViews: number;
    pageViewsDelta: number;
    avgDurationSeconds: number;
    avgPagesPerSession: number;
    bounceRate: number;
    ctaClicks: number;
    formSubmissions: number;
    inquiriesCount: number;
    consultationsCount: number;
    applicationsCount: number;
  };
  sources: Array<{ source: string; count: number; percentage: number }>;
  countries: Array<{ country: string; count: number }>;
  cities: Array<{ city: string; count: number }>;
  devices: Array<{ device: string; count: number }>;
  browsers: Array<{ browser: string; count: number }>;
  topPages: Array<{ path: string; title: string; views: number }>;
  recentEvents: Array<{
    id: string;
    eventType: string;
    eventName: string;
    pagePath: string;
    targetText: string | null;
    time: string;
    country: string;
    city: string;
    device: string;
  }>;
}

export default function AdminAnalyticsPage() {
  const [range, setRange] = useState('7d');
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics/overview?range=${range}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [range]);

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const timeAgo = (dateStr: string) => {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="space-y-8">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Visitor Analytics & Business Intelligence
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Beacon
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-0.5">
            First-party pseudonymous telemetry tracking page impressions, conversion funnels, and enterprise engagement
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Date range filter */}
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5 text-xs font-semibold shadow-xs">
            {[
              { label: 'Today', value: 'today' },
              { label: 'Yesterday', value: 'yesterday' },
              { label: '7 Days', value: '7d' },
              { label: '30 Days', value: '30d' },
              { label: '90 Days', value: '90d' },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setRange(btn.value)}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  range === btn.value
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <button
            onClick={fetchAnalytics}
            title="Refresh Data"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-xs transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-teal-600' : ''}`} />
          </button>
        </div>
      </div>

      {loading && !data ? (
        <div className="p-16 text-center text-xs text-slate-500 bg-white rounded-xl border border-slate-200">
          <div className="w-8 h-8 border-3 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          Aggregating visitor telemetry...
        </div>
      ) : data ? (
        <>
          {/* Top KPI Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Unique Visitors */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold">Unique Visitors</span>
                <Users className="w-4 h-4 text-teal-600" />
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {data.overview.totalVisitors}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                {data.overview.visitorsDelta >= 0 ? (
                  <span className="text-emerald-600 font-semibold flex items-center">
                    <ArrowUp className="w-3 h-3" /> +{data.overview.visitorsDelta}%
                  </span>
                ) : (
                  <span className="text-rose-600 font-semibold flex items-center">
                    <ArrowDown className="w-3 h-3" /> {data.overview.visitorsDelta}%
                  </span>
                )}
                <span className="text-slate-400 text-[11px]">vs prev period</span>
              </div>
            </div>

            {/* Total Page Views */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold">Page Views</span>
                <Eye className="w-4 h-4 text-blue-600" />
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {data.overview.totalPageViews}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                {data.overview.pageViewsDelta >= 0 ? (
                  <span className="text-emerald-600 font-semibold flex items-center">
                    <ArrowUp className="w-3 h-3" /> +{data.overview.pageViewsDelta}%
                  </span>
                ) : (
                  <span className="text-rose-600 font-semibold flex items-center">
                    <ArrowDown className="w-3 h-3" /> {data.overview.pageViewsDelta}%
                  </span>
                )}
                <span className="text-slate-400 text-[11px]">vs prev period</span>
              </div>
            </div>

            {/* Avg Session Duration */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold">Avg Session Duration</span>
                <Clock className="w-4 h-4 text-amber-600" />
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {formatSeconds(data.overview.avgDurationSeconds)}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.overview.avgPagesPerSession} pages / session
              </p>
            </div>

            {/* Conversion & Leads */}
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-semibold">Lead Conversions</span>
                <Inbox className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900">
                {data.overview.formSubmissions}
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                {data.overview.ctaClicks} CTA clicks ({data.overview.bounceRate}% bounce rate)
              </p>
            </div>
          </div>

          {/* Section: Traffic Sources & Top Countries */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Traffic Sources */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-teal-600" />
                  <h2 className="text-sm font-bold text-slate-900">Traffic Acquisition Channels</h2>
                </div>
                <span className="text-xs text-slate-400">{data.overview.totalSessions} Sessions</span>
              </div>

              <div className="space-y-3.5 mt-4">
                {data.sources.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No traffic sources recorded yet.</p>
                ) : (
                  data.sources.map((src) => (
                    <div key={src.source}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-800 capitalize">{src.source}</span>
                        <span className="text-slate-500">
                          {src.count} sessions ({src.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#22A9A2] rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(src.percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Geographical Distribution */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-teal-600" />
                  <h2 className="text-sm font-bold text-slate-900">Top Geographic Markets</h2>
                </div>
                <span className="text-xs text-slate-400">By Visitor Origin</span>
              </div>

              <div className="divide-y divide-slate-100 mt-2">
                {data.countries.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No geolocation data available.</p>
                ) : (
                  data.countries.map((c, idx) => (
                    <div key={c.country} className="py-2.5 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-4 text-slate-400 font-mono text-[11px]">{idx + 1}.</span>
                        <span className="font-semibold text-slate-800">{c.country}</span>
                      </div>
                      <span className="font-medium text-slate-600">{c.count} visitors</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Section: Top Pages & Device Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Pages (2 cols) */}
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-teal-600" />
                  <h2 className="text-sm font-bold text-slate-900">Top Visited Pages & Content</h2>
                </div>
                <span className="text-xs text-slate-400">Total Views</span>
              </div>

              <div className="divide-y divide-slate-100 mt-2">
                {data.topPages.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No page view records found.</p>
                ) : (
                  data.topPages.map((page, idx) => (
                    <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800 truncate">{page.title || page.path}</p>
                        <p className="text-[11px] font-mono text-slate-400 truncate">{page.path}</p>
                      </div>
                      <span className="font-bold text-slate-900 shrink-0">{page.views} views</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Devices & Browsers (1 col) */}
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-6">
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Device Distribution
                </h3>
                <div className="space-y-2">
                  {data.devices.map((d) => (
                    <div key={d.device} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 capitalize text-slate-700">
                        {d.device === 'desktop' && <Monitor className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device === 'mobile' && <Smartphone className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device === 'tablet' && <Tablet className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device}
                      </span>
                      <span className="font-semibold text-slate-800">{d.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                  Browser Share
                </h3>
                <div className="space-y-2">
                  {data.browsers.map((b) => (
                    <div key={b.browser} className="flex items-center justify-between text-xs">
                      <span className="text-slate-700">{b.browser}</span>
                      <span className="font-semibold text-slate-800">{b.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section: Live Activity Feed */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                <h2 className="text-sm font-bold text-slate-900">Live Visitor Stream</h2>
              </div>
              <span className="text-[11px] text-slate-400">Last 20 realtime events</span>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {data.recentEvents.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No recent visitor activity recorded.</p>
              ) : (
                data.recentEvents.map((event) => (
                  <div key={event.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          event.eventType === 'cta_click' ? 'bg-teal-500' : 'bg-blue-400'
                        }`}
                      />
                      <div className="min-w-0">
                        <span className="font-semibold text-slate-800">{event.eventName}</span>
                        <span className="text-slate-400 font-mono text-[11px] block truncate">
                          {event.pagePath} {event.targetText ? `• "${event.targetText}"` : ''}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-slate-500 block text-[11px]">
                        {event.city ? `${event.city}, ` : ''}{event.country}
                      </span>
                      <span className="text-[10px] text-slate-400">{timeAgo(event.time)}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
