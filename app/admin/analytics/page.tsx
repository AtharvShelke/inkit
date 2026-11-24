'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
  Users,
  Eye,
  Clock,
  Share2,
  Globe2,
  Smartphone,
  Monitor,
  Tablet,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Activity,
  Layers,
  Inbox,
  Play,
  Pause,
  MapPin,
  Radio,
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
  const [isLive, setIsLive] = useState(true);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<number>(Date.now());
  const [now, setNow] = useState<number>(Date.now());
  const [newEventIds, setNewEventIds] = useState<Set<string>>(new Set());

  const previousEventIdsRef = useRef<Set<string>>(new Set());

  const fetchAnalytics = useCallback(async (isSilent = false) => {
    if (!isSilent) {
      setLoading(true);
    }
    try {
      const res = await fetch(`/api/admin/analytics/overview?range=${range}`);
      if (res.ok) {
        const json: AnalyticsData = await res.json();

        // Detect newly arrived events for visual highlight
        if (previousEventIdsRef.current.size > 0 && json.recentEvents) {
          const freshIds = json.recentEvents
            .map((e) => e.id)
            .filter((id) => !previousEventIdsRef.current.has(id));

          if (freshIds.length > 0) {
            setNewEventIds((prev) => new Set([...prev, ...freshIds]));
            setTimeout(() => {
              setNewEventIds((prev) => {
                const next = new Set(prev);
                freshIds.forEach((id) => next.delete(id));
                return next;
              });
            }, 4000);
          }
        }

        if (json.recentEvents) {
          previousEventIdsRef.current = new Set(json.recentEvents.map((e) => e.id));
        }

        setData(json);
        setLastRefreshedAt(Date.now());
      }
    } catch (err) {
      console.error('Failed to load analytics:', err);
    } finally {
      if (!isSilent) {
        setLoading(false);
      }
    }
  }, [range]);

  // Initial fetch or when range changes
  useEffect(() => {
    fetchAnalytics(false);
  }, [fetchAnalytics]);

  // Real-time polling timer (every 3 seconds when isLive is active)
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      // Only poll when the document tab is visible to conserve bandwidth
      if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
        fetchAnalytics(true);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive, fetchAnalytics]);

  // Live second ticker for smooth relative time updates (e.g. "just now", "4s ago")
  useEffect(() => {
    const ticker = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(ticker);
  }, []);

  const formatSeconds = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const timeAgo = (dateStr: string) => {
    const diff = Math.max(0, Math.floor((now - new Date(dateStr).getTime()) / 1000));
    if (diff < 4) return 'just now';
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const secondsSinceRefresh = Math.max(0, Math.floor((now - lastRefreshedAt) / 1000));

  const formatLocation = (city?: string, country?: string) => {
    const cleanCity = city && city !== 'Unknown' ? city.trim() : '';
    const cleanCountry = country && country !== 'Unknown' ? country.trim() : '';

    if (cleanCity && cleanCountry) {
      return `${cleanCity}, ${cleanCountry}`;
    }
    if (cleanCity) return cleanCity;
    if (cleanCountry) return cleanCountry;
    return 'Unknown Location';
  };

  return (
    <div className="space-y-5">
      {/* Stripe-style Compact Header & Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900">
              Visitor Analytics & Telemetry
            </h1>
            <button
              onClick={() => setIsLive(!isLive)}
              title={isLive ? 'Pause real-time streaming' : 'Resume real-time streaming'}
              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono font-medium border transition-colors ${
                isLive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70 hover:bg-emerald-100/60'
                  : 'bg-amber-50 text-amber-700 border-amber-200/70 hover:bg-amber-100/60'
              }`}
            >
              {isLive ? (
                <>
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span>Live (3s)</span>
                </>
              ) : (
                <>
                  <Pause className="w-2.5 h-2.5 text-amber-600" />
                  <span>Paused</span>
                </>
              )}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time telemetry tracking visitor impressions, geographical locations, and conversion events.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Segmented range filter */}
          <div className="inline-flex items-center bg-slate-100 p-0.5 rounded-md border border-slate-200/80 text-xs font-medium">
            {[
              { label: 'Today', value: 'today' },
              { label: 'Yesterday', value: 'yesterday' },
              { label: '7D', value: '7d' },
              { label: '30D', value: '30d' },
              { label: '90D', value: '90d' },
            ].map((btn) => (
              <button
                key={btn.value}
                onClick={() => setRange(btn.value)}
                className={`px-2.5 py-1 rounded transition-colors ${
                  range === btn.value
                    ? 'bg-white text-slate-900 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => fetchAnalytics(false)}
            title="Refresh Data Now"
            className="p-1.5 text-slate-500 hover:text-slate-900 bg-white border border-slate-200/80 rounded-md hover:bg-slate-50 shadow-2xs transition-colors"
            aria-label="Refresh analytics data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-[#22A9A2]' : ''}`} />
          </button>
        </div>
      </div>

      {loading && !data ? (
        <div className="p-12 text-center text-xs text-slate-500 bg-white rounded-lg border border-slate-200/80">
          <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          Aggregating telemetry streams…
        </div>
      ) : data ? (
        <>
          {/* Top KPI Metrics Row (Stripe Style) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Unique Visitors */}
            <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-medium">Unique Visitors</span>
                <Users className="w-3.5 h-3.5 text-[#22A9A2]" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-slate-900 font-mono">
                {data.overview.totalVisitors}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                {data.overview.visitorsDelta >= 0 ? (
                  <span className="text-emerald-600 font-medium font-mono flex items-center">
                    <ArrowUp className="w-3 h-3" /> +{data.overview.visitorsDelta}%
                  </span>
                ) : (
                  <span className="text-rose-600 font-medium font-mono flex items-center">
                    <ArrowDown className="w-3 h-3" /> {data.overview.visitorsDelta}%
                  </span>
                )}
                <span className="text-slate-400">vs prev period</span>
              </div>
            </div>

            {/* Total Page Views */}
            <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-medium">Page Views</span>
                <Eye className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-slate-900 font-mono">
                {data.overview.totalPageViews}
              </p>
              <div className="flex items-center gap-1.5 mt-1 text-xs">
                {data.overview.pageViewsDelta >= 0 ? (
                  <span className="text-emerald-600 font-medium font-mono flex items-center">
                    <ArrowUp className="w-3 h-3" /> +{data.overview.pageViewsDelta}%
                  </span>
                ) : (
                  <span className="text-rose-600 font-medium font-mono flex items-center">
                    <ArrowDown className="w-3 h-3" /> {data.overview.pageViewsDelta}%
                  </span>
                )}
                <span className="text-slate-400">vs prev period</span>
              </div>
            </div>

            {/* Avg Session Duration */}
            <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-medium">Avg Session Duration</span>
                <Clock className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-slate-900 font-mono">
                {formatSeconds(data.overview.avgDurationSeconds)}
              </p>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                {data.overview.avgPagesPerSession} pages / session
              </p>
            </div>

            {/* Conversion & Leads */}
            <div className="p-3.5 rounded-lg bg-white border border-slate-200/80 shadow-2xs">
              <div className="flex items-center justify-between text-slate-500 mb-1">
                <span className="text-xs font-medium">Lead Conversions</span>
                <Inbox className="w-3.5 h-3.5 text-indigo-600" />
              </div>
              <p className="text-xl font-semibold tracking-tight text-slate-900 font-mono">
                {data.overview.formSubmissions}
              </p>
              <p className="text-xs text-slate-400 mt-1 font-mono">
                {data.overview.ctaClicks} clicks • {data.overview.bounceRate}% bounce
              </p>
            </div>
          </div>

          {/* Section: Traffic Sources & Top Countries */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Traffic Sources */}
            <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Share2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Acquisition Channels</h2>
                </div>
                <span className="text-xs font-mono text-slate-400">{data.overview.totalSessions} Sessions</span>
              </div>

              <div className="space-y-3 mt-3">
                {data.sources.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No traffic sources recorded yet.</p>
                ) : (
                  data.sources.map((src) => (
                    <div key={src.source}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-800 capitalize">{src.source}</span>
                        <span className="font-mono text-slate-500">
                          {src.count} ({src.percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#22A9A2] rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(src.percentage, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Geographical Distribution */}
            <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Geographic Markets</h2>
                </div>
                <span className="text-xs text-slate-400">By Visitor Origin</span>
              </div>

              <div className="divide-y divide-slate-100 mt-1">
                {data.countries.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No geolocation data available.</p>
                ) : (
                  data.countries.map((c, idx) => (
                    <div key={c.country} className="py-2 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-4 text-slate-400 font-mono">{idx + 1}.</span>
                        <span className="font-medium text-slate-800">{c.country}</span>
                      </div>
                      <span className="font-mono text-slate-600">{c.count} visitors</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Section: Top Pages & Device Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Top Pages (2 cols) */}
            <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#22A9A2]" />
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Top Visited Pages</h2>
                </div>
                <span className="text-xs text-slate-400">Total Views</span>
              </div>

              <div className="divide-y divide-slate-100 mt-1">
                {data.topPages.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">No page view records found.</p>
                ) : (
                  data.topPages.map((page, idx) => (
                    <div key={idx} className="py-2 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-800 truncate">{page.title || page.path}</p>
                        <p className="font-mono text-slate-400 truncate">{page.path}</p>
                      </div>
                      <span className="font-mono font-semibold text-slate-900 shrink-0">{page.views}</span>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Devices & Browsers (1 col) */}
            <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Device Distribution
                </h3>
                <div className="space-y-1.5">
                  {data.devices.map((d) => (
                    <div key={d.device} className="flex items-center justify-between text-xs py-1 border-b border-slate-50 last:border-0">
                      <span className="flex items-center gap-2 capitalize text-slate-700">
                        {d.device === 'desktop' && <Monitor className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device === 'mobile' && <Smartphone className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device === 'tablet' && <Tablet className="w-3.5 h-3.5 text-slate-400" />}
                        {d.device}
                      </span>
                      <span className="font-mono font-medium text-slate-800">{d.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Browser Share
                </h3>
                <div className="space-y-1.5">
                  {data.browsers.map((b) => (
                    <div key={b.browser} className="flex items-center justify-between text-xs py-1 border-b border-slate-50 last:border-0">
                      <span className="text-slate-700">{b.browser}</span>
                      <span className="font-mono font-medium text-slate-800">{b.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section: Live Activity Stream */}
          <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-emerald-600" />
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Realtime Event Stream</h2>
                {isLive && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Auto-updating (3s)
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400 font-mono text-[11px]">
                  {secondsSinceRefresh < 2 ? 'Updated just now' : `Updated ${secondsSinceRefresh}s ago`}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-400">Last 20 telemetry events</span>
              </div>
            </div>

            <div className="divide-y divide-slate-100 mt-1">
              {data.recentEvents.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center">No recent visitor activity recorded.</p>
              ) : (
                data.recentEvents.map((event) => {
                  const isNew = newEventIds.has(event.id);
                  const locationStr = formatLocation(event.city, event.country);

                  return (
                    <div
                      key={event.id}
                      className={`py-2 px-1.5 -mx-1.5 rounded transition-all duration-500 flex items-center justify-between gap-3 text-xs ${
                        isNew ? 'bg-emerald-50/70 border-l-2 border-[#22A9A2] pl-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            event.eventType === 'cta_click'
                              ? 'bg-[#22A9A2]'
                              : event.eventType === 'duration_ping'
                              ? 'bg-indigo-500'
                              : 'bg-blue-500'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-medium text-slate-800">{event.eventName}</span>
                            {isNew && (
                              <span className="px-1 py-0.2 rounded text-[9px] font-mono font-semibold bg-[#22A9A2]/15 text-[#22A9A2] uppercase tracking-wider">
                                New
                              </span>
                            )}
                          </div>
                          <span className="text-slate-400 font-mono block truncate">
                            {event.pagePath} {event.targetText ? `• “${event.targetText}”` : ''}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="flex items-center justify-end gap-1 text-slate-600 font-medium">
                          <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="block truncate max-w-[160px] sm:max-w-none">
                            {locationStr}
                          </span>
                        </div>
                        <span className="text-slate-400 font-mono text-[11px] block">{timeAgo(event.time)}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
