/**
 * Geolocation resolution utility for Ink IT Solutions.
 * Supports CDN edge headers (Cloudflare, Vercel, CloudFront),
 * client-side IP geolocation lookup, and instant timezone fallback.
 */

export interface GeoLocation {
  country: string;
  region: string;
  city: string;
  countryCode?: string;
  source: 'cache' | 'ip' | 'timezone' | 'header' | 'unknown';
}

const TIMEZONE_MAP: Record<string, { country: string; city: string; region: string; countryCode: string }> = {
  // India
  'Asia/Kolkata': { country: 'India', city: 'Kolkata', region: 'West Bengal', countryCode: 'IN' },
  'Asia/Calcutta': { country: 'India', city: 'Kolkata', region: 'West Bengal', countryCode: 'IN' },

  // Australia & New Zealand
  'Australia/Melbourne': { country: 'Australia', city: 'Melbourne', region: 'Victoria', countryCode: 'AU' },
  'Australia/Sydney': { country: 'Australia', city: 'Sydney', region: 'New South Wales', countryCode: 'AU' },
  'Australia/Brisbane': { country: 'Australia', city: 'Brisbane', region: 'Queensland', countryCode: 'AU' },
  'Australia/Perth': { country: 'Australia', city: 'Perth', region: 'Western Australia', countryCode: 'AU' },
  'Australia/Adelaide': { country: 'Australia', city: 'Adelaide', region: 'South Australia', countryCode: 'AU' },
  'Australia/Hobart': { country: 'Australia', city: 'Hobart', region: 'Tasmania', countryCode: 'AU' },
  'Australia/Darwin': { country: 'Australia', city: 'Darwin', region: 'Northern Territory', countryCode: 'AU' },
  'Pacific/Auckland': { country: 'New Zealand', city: 'Auckland', region: 'Auckland', countryCode: 'NZ' },

  // United States & Canada
  'America/New_York': { country: 'United States', city: 'New York', region: 'New York', countryCode: 'US' },
  'America/Los_Angeles': { country: 'United States', city: 'Los Angeles', region: 'California', countryCode: 'US' },
  'America/Chicago': { country: 'United States', city: 'Chicago', region: 'Illinois', countryCode: 'US' },
  'America/Denver': { country: 'United States', city: 'Denver', region: 'Colorado', countryCode: 'US' },
  'America/Phoenix': { country: 'United States', city: 'Phoenix', region: 'Arizona', countryCode: 'US' },
  'America/Detroit': { country: 'United States', city: 'Detroit', region: 'Michigan', countryCode: 'US' },
  'America/Toronto': { country: 'Canada', city: 'Toronto', region: 'Ontario', countryCode: 'CA' },
  'America/Vancouver': { country: 'Canada', city: 'Vancouver', region: 'British Columbia', countryCode: 'CA' },
  'America/Montreal': { country: 'Canada', city: 'Montreal', region: 'Quebec', countryCode: 'CA' },

  // Europe & UK
  'Europe/London': { country: 'United Kingdom', city: 'London', region: 'England', countryCode: 'GB' },
  'Europe/Paris': { country: 'France', city: 'Paris', region: 'Île-de-France', countryCode: 'FR' },
  'Europe/Berlin': { country: 'Germany', city: 'Berlin', region: 'Berlin', countryCode: 'DE' },
  'Europe/Frankfurt': { country: 'Germany', city: 'Frankfurt', region: 'Hesse', countryCode: 'DE' },
  'Europe/Amsterdam': { country: 'Netherlands', city: 'Amsterdam', region: 'North Holland', countryCode: 'NL' },
  'Europe/Dublin': { country: 'Ireland', city: 'Dublin', region: 'Leinster', countryCode: 'IE' },
  'Europe/Zurich': { country: 'Switzerland', city: 'Zurich', region: 'Zurich', countryCode: 'CH' },
  'Europe/Madrid': { country: 'Spain', city: 'Madrid', region: 'Madrid', countryCode: 'ES' },
  'Europe/Rome': { country: 'Italy', city: 'Rome', region: 'Lazio', countryCode: 'IT' },
  'Europe/Stockholm': { country: 'Sweden', city: 'Stockholm', region: 'Stockholm', countryCode: 'SE' },

  // Asia & Middle East
  'Asia/Dubai': { country: 'United Arab Emirates', city: 'Dubai', region: 'Dubai', countryCode: 'AE' },
  'Asia/Singapore': { country: 'Singapore', city: 'Singapore', region: 'Singapore', countryCode: 'SG' },
  'Asia/Tokyo': { country: 'Japan', city: 'Tokyo', region: 'Tokyo', countryCode: 'JP' },
  'Asia/Hong_Kong': { country: 'Hong Kong', city: 'Hong Kong', region: 'Hong Kong', countryCode: 'HK' },
  'Asia/Seoul': { country: 'South Korea', city: 'Seoul', region: 'Seoul', countryCode: 'KR' },
  'Asia/Bangkok': { country: 'Thailand', city: 'Bangkok', region: 'Bangkok', countryCode: 'TH' },
  'Asia/Jakarta': { country: 'Indonesia', city: 'Jakarta', region: 'Jakarta', countryCode: 'ID' },
  'Asia/Kuala_Lumpur': { country: 'Malaysia', city: 'Kuala Lumpur', region: 'Federal Territory', countryCode: 'MY' },
  'Asia/Manila': { country: 'Philippines', city: 'Manila', region: 'Metro Manila', countryCode: 'PH' },
  'Asia/Riyadh': { country: 'Saudi Arabia', city: 'Riyadh', region: 'Riyadh', countryCode: 'SA' },
};

/**
 * Safely decodes URI components and trims whitespace.
 */
export function safeDecode(value?: string | null): string {
  if (!value) return '';
  try {
    return decodeURIComponent(value).trim();
  } catch {
    return value.trim();
  }
}

/**
 * Fallback parser when a timezone is not in the explicit map.
 */
export function parseTimezoneFallback(tz: string): GeoLocation {
  const parts = tz.split('/');
  const rawCity = parts.length > 1 ? parts[parts.length - 1].replace(/_/g, ' ') : tz;
  const continent = parts[0] || '';

  let country = 'Unknown';
  if (continent === 'America') country = 'United States';
  else if (continent === 'Australia') country = 'Australia';
  else if (continent === 'Europe') country = 'Europe';
  else if (continent === 'Asia') country = 'Asia';
  else if (continent === 'Africa') country = 'Africa';

  return {
    country,
    region: '',
    city: rawCity,
    source: 'timezone',
  };
}

/**
 * Get instant location estimate based on the client browser's timezone.
 */
export function getTimezoneLocation(): GeoLocation {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_MAP[tz]) {
      const match = TIMEZONE_MAP[tz];
      return {
        country: match.country,
        region: match.region,
        city: match.city,
        countryCode: match.countryCode,
        source: 'timezone',
      };
    }
    if (tz) {
      return parseTimezoneFallback(tz);
    }
  } catch {}

  return {
    country: 'Unknown',
    region: '',
    city: '',
    source: 'unknown',
  };
}

/**
 * Fetches real geolocation from client-side IP lookup.
 * Uses sessionStorage / localStorage cache to avoid repeated lookups.
 */
export async function resolveClientLocation(): Promise<GeoLocation> {
  const STORAGE_KEY = 'inkit_geo';

  // 1. Check storage cache
  if (typeof window !== 'undefined') {
    try {
      const cached = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as GeoLocation;
        if (parsed.country && parsed.country !== 'Unknown') {
          return { ...parsed, source: 'cache' };
        }
      }
    } catch {}
  }

  // 2. Instant timezone baseline
  const baseline = getTimezoneLocation();

  // 3. Perform fast client-side IP lookup
  if (typeof window !== 'undefined') {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      // Primary: ipwho.is
      const res = await fetch('https://ipwho.is/', {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
      clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        if (data.success !== false && data.country) {
          const geo: GeoLocation = {
            country: safeDecode(data.country),
            region: safeDecode(data.region || ''),
            city: safeDecode(data.city || ''),
            countryCode: data.country_code || '',
            source: 'ip',
          };

          try {
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(geo));
            localStorage.setItem(STORAGE_KEY, JSON.stringify(geo));
          } catch {}

          return geo;
        }
      }
    } catch {
      // Fallback: freeipapi.com
      try {
        const controller2 = new AbortController();
        const timeoutId2 = setTimeout(() => controller2.abort(), 2500);

        const res2 = await fetch('https://freeipapi.com/api/json', {
          signal: controller2.signal,
          headers: { Accept: 'application/json' },
        });
        clearTimeout(timeoutId2);

        if (res2.ok) {
          const data2 = await res2.json();
          if (data2.countryName) {
            const geo: GeoLocation = {
              country: safeDecode(data2.countryName),
              region: safeDecode(data2.regionName || ''),
              city: safeDecode(data2.cityName || ''),
              countryCode: data2.countryCode || '',
              source: 'ip',
            };

            try {
              sessionStorage.setItem(STORAGE_KEY, JSON.stringify(geo));
              localStorage.setItem(STORAGE_KEY, JSON.stringify(geo));
            } catch {}

            return geo;
          }
        }
      } catch {}
    }
  }

  // Fallback to timezone baseline
  return baseline;
}
