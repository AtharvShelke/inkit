'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function AnalyticsTracker() {
  const pathname = usePathname();
  const sessionStartTime = useRef<number>(0);
  const lastPathname = useRef<string>('');

  useEffect(() => {
    if (!sessionStartTime.current) {
      sessionStartTime.current = Date.now();
    }
    // Never track admin panel pages
    if (!pathname || pathname.startsWith('/admin')) {
      return;
    }

    // Helper to get or generate cookie/storage IDs
    const getStorageId = (storage: Storage, key: string): string => {
      let id = storage.getItem(key);
      if (!id) {
        id = Math.random().toString(36).substring(2) + Date.now().toString(36);
        storage.setItem(key, id);
      }
      return id;
    };

    let visitorToken = '';
    let sessionToken = '';

    try {
      visitorToken = getStorageId(localStorage, 'inkit_vid');
      sessionToken = getStorageId(sessionStorage, 'inkit_sid');
    } catch {
      // Fallback if storage access is restricted
      visitorToken = 'anon-' + Math.random().toString(36).substring(2);
      sessionToken = 'ses-' + Math.random().toString(36).substring(2);
    }

    // Parse UTM parameters from URL if present
    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get('utm_source') || undefined;
    const utmMedium = urlParams.get('utm_medium') || undefined;
    const utmCampaign = urlParams.get('utm_campaign') || undefined;
    const utmContent = urlParams.get('utm_content') || undefined;

    // Track Page View
    if (lastPathname.current !== pathname) {
      lastPathname.current = pathname;

      const payload = {
        visitorToken,
        sessionToken,
        eventType: 'page_view',
        eventName: 'Page View',
        pagePath: pathname,
        pageTitle: typeof document !== 'undefined' ? document.title : '',
        referrer: typeof document !== 'undefined' ? document.referrer : '',
        utmSource,
        utmMedium,
        utmCampaign,
        utmContent,
      };

      try {
        fetch('/api/analytics/collect', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      } catch {}
    }

    // Click handler for CTA buttons
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a, button');
      if (!target) return;

      const ctaName = target.getAttribute('data-analytics-cta') ||
                      target.getAttribute('aria-label') ||
                      target.textContent?.trim()?.slice(0, 50);

      const href = target.getAttribute('href');

      // Check if it looks like an important conversion or navigation action
      const isAction = target.getAttribute('data-analytics-cta') ||
                       (href && (href.startsWith('/contact') || href.startsWith('/consultation') || href.startsWith('/careers') || href.startsWith('/case-study') || href.includes('calendly') || href.startsWith('mailto:')));

      if (isAction && ctaName) {
        const payload = {
          visitorToken,
          sessionToken,
          eventType: 'cta_click',
          eventName: `CTA: ${ctaName}`,
          pagePath: pathname,
          targetText: ctaName,
          targetUrl: href || undefined,
        };

        try {
          fetch('/api/analytics/collect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
            keepalive: true,
          }).catch(() => {});
        } catch {}
      }
    };

    // Duration sync on page hide / unload
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        const durationSeconds = Math.round((Date.now() - sessionStartTime.current) / 1000);
        if (durationSeconds > 0) {
          const payload = JSON.stringify({
            visitorToken,
            sessionToken,
            eventType: 'duration_ping',
            eventName: 'Session Duration Ping',
            pagePath: pathname,
            durationSeconds,
          });

          if (navigator.sendBeacon) {
            navigator.sendBeacon('/api/analytics/collect', payload);
          } else {
            fetch('/api/analytics/collect', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: payload,
              keepalive: true,
            }).catch(() => {});
          }
        }
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [pathname]);

  return null;
}
