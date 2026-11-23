import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'node:crypto';

// Fast device/browser parser
function parseUserAgent(ua: string) {
  const uaLower = ua.toLowerCase();
  
  // Bot detection
  const isBot = /bot|spider|crawl|slurp|mediapartners|googlebot|bingbot|yandex|duckduckbot|baiduspider|facebookexternalhit|whatsapp/i.test(ua);

  // Device type
  let deviceType = 'desktop';
  if (/tablet|ipad|playbook|silk/i.test(uaLower)) {
    deviceType = 'tablet';
  } else if (/mobile|iphone|android|touch/i.test(uaLower)) {
    deviceType = 'mobile';
  }

  // Browser
  let browser = 'Unknown';
  if (uaLower.includes('edg/')) browser = 'Edge';
  else if (uaLower.includes('chrome/')) browser = 'Chrome';
  else if (uaLower.includes('safari/') && !uaLower.includes('chrome/')) browser = 'Safari';
  else if (uaLower.includes('firefox/')) browser = 'Firefox';
  else if (uaLower.includes('opera/') || uaLower.includes('opr/')) browser = 'Opera';

  // OS
  let os = 'Unknown';
  if (uaLower.includes('win')) os = 'Windows';
  else if (uaLower.includes('macintosh') || uaLower.includes('mac os')) os = 'macOS';
  else if (uaLower.includes('linux') && !uaLower.includes('android')) os = 'Linux';
  else if (uaLower.includes('android')) os = 'Android';
  else if (uaLower.includes('iphone') || uaLower.includes('ipad')) os = 'iOS';

  return { isBot, deviceType, browser, os };
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.json().catch(() => ({}));
    const headers = req.headers;

    const userAgent = headers.get('user-agent') || '';
    const ip = headers.get('x-forwarded-for')?.split(',')[0].trim() ||
               headers.get('x-real-ip') ||
               '127.0.0.1';

    // Geolocation from CDN headers or default to Australia
    const country = headers.get('cf-ipcountry') ||
                    headers.get('x-vercel-ip-country') ||
                    headers.get('x-country') ||
                    (rawBody.country || 'Australia');
    const region = headers.get('cf-region') ||
                   headers.get('x-vercel-ip-country-region') ||
                   (rawBody.region || 'Victoria');
    const city = headers.get('cf-ipcity') ||
                 headers.get('x-vercel-ip-city') ||
                 (rawBody.city || 'Melbourne');

    const { isBot, deviceType, browser, os } = parseUserAgent(userAgent);

    // Visitor token: client-sent token or hashed ip+ua
    let visitorToken = rawBody.visitorToken;
    if (!visitorToken) {
      visitorToken = crypto.createHash('sha256').update(`${ip}-${userAgent}`).digest('hex').slice(0, 32);
    }

    // IP Hash for privacy
    const ipHash = crypto.createHash('sha256').update(ip + '-ink-analytics-salt').digest('hex').slice(0, 32);

    // Find or create Visitor
    const visitor = await prisma.analyticsVisitor.upsert({
      where: { visitorToken },
      update: {
        lastSeen: new Date(),
        browser,
        os,
        deviceType,
        country: country !== 'Unknown' ? country : undefined,
        city: city !== 'Unknown' ? city : undefined,
      },
      create: {
        visitorToken,
        ipHash,
        country,
        region,
        city,
        browser,
        os,
        deviceType,
      },
    });

    // Session token
    let sessionToken = rawBody.sessionToken;
    if (!sessionToken) {
      sessionToken = crypto.randomBytes(16).toString('hex');
    }

    // Traffic source determination
    const referrer = rawBody.referrer || '';
    let referrerDomain = '';
    let trafficSource = 'direct';

    if (referrer) {
      try {
        const refUrl = new URL(referrer);
        referrerDomain = refUrl.hostname;
        if (referrerDomain.includes('google') || referrerDomain.includes('bing') || referrerDomain.includes('duckduckgo')) {
          trafficSource = 'organic';
        } else if (referrerDomain.includes('linkedin') || referrerDomain.includes('twitter') || referrerDomain.includes('facebook') || referrerDomain.includes('t.co')) {
          trafficSource = 'social';
        } else if (!referrerDomain.includes('inkitsolutions.com.au') && !referrerDomain.includes('localhost')) {
          trafficSource = 'referral';
        }
      } catch {}
    }

    if (rawBody.utmSource) {
      trafficSource = 'campaign';
    }

    // Upsert Session
    const session = await prisma.analyticsSession.upsert({
      where: { sessionToken },
      update: {
        endedAt: new Date(),
        pageViewCount: { increment: rawBody.eventType === 'page_view' ? 1 : 0 },
        durationSeconds: rawBody.durationSeconds || undefined,
        exitPage: rawBody.pagePath || undefined,
      },
      create: {
        sessionToken,
        visitorId: visitor.id,
        entryPage: rawBody.pagePath || '/',
        exitPage: rawBody.pagePath || '/',
        referrer,
        referrerDomain,
        trafficSource,
        utmSource: rawBody.utmSource,
        utmMedium: rawBody.utmMedium,
        utmCampaign: rawBody.utmCampaign,
        utmContent: rawBody.utmContent,
        isBot,
      },
    });

    // Create Event
    const event = await prisma.analyticsEvent.create({
      data: {
        sessionId: session.id,
        visitorId: visitor.id,
        eventType: rawBody.eventType || 'page_view',
        eventName: rawBody.eventName || 'Page View',
        pagePath: rawBody.pagePath || '/',
        pageTitle: rawBody.pageTitle || 'Ink IT Solutions',
        targetText: rawBody.targetText,
        targetUrl: rawBody.targetUrl,
        metadata: rawBody.metadata || {},
      },
    });

    return NextResponse.json({
      success: true,
      visitorToken,
      sessionToken,
      eventId: event.id,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
