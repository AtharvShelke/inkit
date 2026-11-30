import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminSessionFromCookies } from '@/lib/auth';
import { safeDecode } from '@/lib/geo';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const range = searchParams.get('range') || '7d';

  // Compute start date based on range
  const now = new Date();
  let startDate = new Date();
  let prevStartDate = new Date();
  let prevEndDate = new Date();

  if (range === 'today') {
    startDate.setHours(0, 0, 0, 0);
    prevStartDate = new Date(startDate.getTime() - 24 * 60 * 60 * 1000);
    prevEndDate = new Date(startDate.getTime());
  } else if (range === 'yesterday') {
    startDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    startDate.setHours(0, 0, 0, 0);
    const endOfYesterday = new Date(startDate.getTime() + 24 * 60 * 60 * 1000);
    prevStartDate = new Date(startDate.getTime() - 24 * 60 * 60 * 1000);
    prevEndDate = new Date(startDate.getTime());
  } else if (range === '30d') {
    startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    prevStartDate = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
    prevEndDate = new Date(startDate.getTime());
  } else if (range === '90d') {
    startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
    prevStartDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
    prevEndDate = new Date(startDate.getTime());
  } else {
    // default 7d
    startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    prevStartDate = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
    prevEndDate = new Date(startDate.getTime());
  }

  try {
    // Current period metrics
    const [
      totalSessions,
      uniqueVisitors,
      totalEvents,
      pageViews,
      ctaClicks,
      formSubmissions,
      sessionsData,
      visitorsData,
      topPageEvents,
      recentEvents,
      // Previous period for comparison
      prevSessionsCount,
      prevVisitorsCount,
      prevPageViewsCount,
    ] = await Promise.all([
      prisma.analyticsSession.count({ where: { startedAt: { gte: startDate } } }),
      prisma.analyticsVisitor.count({ where: { lastSeen: { gte: startDate } } }),
      prisma.analyticsEvent.count({ where: { createdAt: { gte: startDate } } }),
      prisma.analyticsEvent.count({ where: { eventType: 'page_view', createdAt: { gte: startDate } } }),
      prisma.analyticsEvent.count({ where: { eventType: 'cta_click', createdAt: { gte: startDate } } }),
      prisma.analyticsEvent.count({ where: { eventType: 'form_submit', createdAt: { gte: startDate } } }),
      prisma.analyticsSession.findMany({
        where: { startedAt: { gte: startDate } },
        select: {
          id: true,
          durationSeconds: true,
          pageViewCount: true,
          trafficSource: true,
          utmSource: true,
          utmMedium: true,
          utmCampaign: true,
          referrerDomain: true,
        },
      }),
      prisma.analyticsVisitor.findMany({
        where: { lastSeen: { gte: startDate } },
        select: {
          country: true,
          city: true,
          deviceType: true,
          browser: true,
          os: true,
        },
      }),
      prisma.analyticsEvent.groupBy({
        by: ['pagePath', 'pageTitle'],
        where: { eventType: 'page_view', createdAt: { gte: startDate } },
        _count: { id: true },
        orderBy: { _count: { id: 'desc' } },
        take: 15,
      }),
      prisma.analyticsEvent.findMany({
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: {
          id: true,
          eventType: true,
          eventName: true,
          pagePath: true,
          targetText: true,
          createdAt: true,
          visitor: {
            select: {
              country: true,
              city: true,
              deviceType: true,
            },
          },
        },
      }),
      // Prev period
      prisma.analyticsSession.count({ where: { startedAt: { gte: prevStartDate, lt: prevEndDate } } }),
      prisma.analyticsVisitor.count({ where: { lastSeen: { gte: prevStartDate, lt: prevEndDate } } }),
      prisma.analyticsEvent.count({ where: { eventType: 'page_view', createdAt: { gte: prevStartDate, lt: prevEndDate } } }),
    ]);

    // Calculate averages & rates
    const avgDurationSeconds = totalSessions > 0
      ? Math.round(sessionsData.reduce((acc, s) => acc + (s.durationSeconds || 0), 0) / totalSessions)
      : 0;

    const singlePageSessions = sessionsData.filter((s) => s.pageViewCount <= 1).length;
    const bounceRate = totalSessions > 0 ? Math.round((singlePageSessions / totalSessions) * 100) : 0;

    const avgPagesPerSession = totalSessions > 0
      ? +(sessionsData.reduce((acc, s) => acc + (s.pageViewCount || 1), 0) / totalSessions).toFixed(1)
      : 0;

    // Traffic sources breakdown
    const sourceMap: Record<string, number> = {};
    for (const s of sessionsData) {
      const src = s.trafficSource || 'direct';
      sourceMap[src] = (sourceMap[src] || 0) + 1;
    }

    // Country breakdown
    const countryMap: Record<string, number> = {};
    const cityMap: Record<string, number> = {};
    const deviceMap: Record<string, number> = {};
    const browserMap: Record<string, number> = {};

    for (const v of visitorsData) {
      const rawCountry = v.country ? safeDecode(v.country) : '';
      if (rawCountry && rawCountry !== 'Unknown') {
        countryMap[rawCountry] = (countryMap[rawCountry] || 0) + 1;
      }

      const rawCity = v.city ? safeDecode(v.city) : '';
      if (rawCity && rawCity !== 'Unknown') {
        cityMap[rawCity] = (cityMap[rawCity] || 0) + 1;
      }

      const d = v.deviceType || 'desktop';
      deviceMap[d] = (deviceMap[d] || 0) + 1;

      const b = v.browser || 'Chrome';
      browserMap[b] = (browserMap[b] || 0) + 1;
    }

    // Lead submissions from inquiries and consultations
    const [inquiriesCount, consultationsCount, applicationsCount] = await Promise.all([
      prisma.contactInquiry.count({ where: { createdAt: { gte: startDate } } }),
      prisma.consultationBooking.count({ where: { createdAt: { gte: startDate } } }),
      prisma.careerApplication.count({ where: { createdAt: { gte: startDate } } }),
    ]);

    // Percentage change helper
    const calcChange = (curr: number, prev: number) => {
      if (prev === 0) return curr > 0 ? 100 : 0;
      return Math.round(((curr - prev) / prev) * 100);
    };

    return NextResponse.json({
      overview: {
        totalVisitors: uniqueVisitors,
        visitorsDelta: calcChange(uniqueVisitors, prevVisitorsCount),
        totalSessions,
        sessionsDelta: calcChange(totalSessions, prevSessionsCount),
        totalPageViews: pageViews,
        pageViewsDelta: calcChange(pageViews, prevPageViewsCount),
        avgDurationSeconds,
        avgPagesPerSession,
        bounceRate,
        ctaClicks,
        formSubmissions: formSubmissions + inquiriesCount + consultationsCount,
        inquiriesCount,
        consultationsCount,
        applicationsCount,
      },
      sources: Object.entries(sourceMap).map(([source, count]) => ({
        source,
        count,
        percentage: totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0,
      })),
      countries: Object.entries(countryMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([country, count]) => ({ country, count })),
      cities: Object.entries(cityMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([city, count]) => ({ city, count })),
      devices: Object.entries(deviceMap).map(([device, count]) => ({ device, count })),
      browsers: Object.entries(browserMap).map(([browser, count]) => ({ browser, count })),
      topPages: topPageEvents.map((p) => ({
        path: p.pagePath,
        title: p.pageTitle || p.pagePath,
        views: p._count.id,
      })),
      recentEvents: recentEvents.map((e) => {
        const rawCountry = e.visitor?.country ? safeDecode(e.visitor.country) : '';
        const rawCity = e.visitor?.city ? safeDecode(e.visitor.city) : '';

        return {
          id: e.id,
          eventType: e.eventType,
          eventName: e.eventName,
          pagePath: e.pagePath,
          targetText: e.targetText,
          time: e.createdAt,
          country: rawCountry && rawCountry !== 'Unknown' ? rawCountry : 'Unknown',
          city: rawCity && rawCity !== 'Unknown' ? rawCity : '',
          device: e.visitor?.deviceType || 'desktop',
        };
      }),
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

