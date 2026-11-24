'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function CustomCursor() {
  const pathname = usePathname() || '/';
  const isLandingPage = pathname === '/';

  useEffect(() => {
    if (typeof document === 'undefined') return;

    if (isLandingPage) {
      document.body.classList.add('landing-cursor-active');
    } else {
      document.body.classList.remove('landing-cursor-active');
      if (document.documentElement.getAttribute('data-chrome') !== 'ready') {
        document.documentElement.setAttribute('data-chrome', 'ready');
      }
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.body.classList.remove('landing-cursor-active');
      }
    };
  }, [isLandingPage, pathname]);

  // Only the landing page renders its own custom cursor (via ExperienceRoot's <Cursor />);
  // all other subpages (including /admin, /admin/login, /careers, etc.) use the native cursor.
  return null;
}
