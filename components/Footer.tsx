'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowRight, ArrowUp, ArrowUpRight, Copy } from 'lucide-react';
import { CAPABILITY_FAMILIES } from '@/data/capabilityFamilies';
import { showToast } from '@/components/experience/Toast';

export function Footer() {
  const pathname = usePathname();
  const hideFooter = Boolean(pathname?.startsWith('/admin') || pathname?.startsWith('/docs'));

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [siteEmail, setSiteEmail] = useState('info@inkitsolutions.com.au');

  useEffect(() => {
    if (hideFooter) return;
    let active = true;
    fetch('/api/public/site-config')
      .then((res) => (res.ok ? res.json() : null))
      .then((cfg) => {
        if (active && cfg?.contactEmail) {
          setSiteEmail(cfg.contactEmail);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [hideFooter]);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  if (hideFooter) return null;

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bot honeypot filter
    if (honeypot) return;

    const emailTrimmed = newsletterEmail.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid corporate email address.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: emailTrimmed,
          source: 'footer',
          honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setFeedback(data.message || 'Subscribed successfully to INK IT Solutions enterprise insights.');
        setNewsletterEmail('');
      } else {
        setStatus('error');
        setFeedback(data.error || 'Failed to process subscription. Please try again.');
      }
    } catch {
      setStatus('error');
      setFeedback('Unable to connect to service. Please check your network and try again.');
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard`);
      });
    }
  };

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  const companyLinks = [
    ['About us', '/about-us'], ['Our story', '/our-story'], ['Careers', '/careers'],
    ['Life at INK IT', '/life-at-inkit'], ['Global delivery', '/gcc'], ['Contact', '/contact-us'],
  ];
  const resourceLinks = [
    ['All services', '/services'], ['Industries', '/services#industries'],
    ['Packaged solutions', '/services/premium-packaged-solutions'], ['Products & IP', '/products'],
    ['Case studies', '/case-study'], ['Insights', '/blog'], ['Gallery', '/gallery'], ['Documentation', '/docs'],
  ];
  return (
    <footer id="footer" data-id="enterprise-footer" aria-label="Site Footer" className="enterprise-footer relative z-30">
      <div className="enterprise-shell">
        <div className="enterprise-footer-top">
          <div className="enterprise-footer-brand">
            <Link href="/"><Image src="/brand/logo-white.svg" width={180} height={45} alt="INK IT Solutions home" /></Link>
            <p>Global enterprise applications, cloud and SAP consulting.</p>
            <Link href="/contact-us" className="enterprise-footer-link">Start a conversation <ArrowRight size={17} /></Link>
          </div>
          <div className="enterprise-footer-news">
            <h2>Stay connected.</h2>
            <p>Enterprise technology insights and news from INK.</p>
            <form onSubmit={handleNewsletterSubmit}>
              <label htmlFor="footer-newsletter-email">Email address</label>
              <input name="honeypot" type="text" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} className="sr-only" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="enterprise-footer-form">
                <input id="footer-newsletter-email" type="email" autoComplete="email" required value={newsletterEmail} placeholder="Email address" onChange={(event) => { setNewsletterEmail(event.target.value); if (status !== 'idle') { setStatus('idle'); setFeedback(''); } }} aria-describedby={feedback ? 'footer-newsletter-feedback' : undefined} />
                <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Subscribing…' : status === 'success' ? 'Subscribed' : 'Subscribe'} <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
              {feedback && <p id="footer-newsletter-feedback" role="status" aria-live="polite">{feedback}</p>}
              <p className="enterprise-footer-privacy">By subscribing, you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
            </form>
          </div>
        </div>
        <div className="enterprise-footer-directory">
          <nav aria-label="Company"><h3>Company</h3>{companyLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
          <nav aria-label="Services and resources"><h3>Explore</h3>{resourceLinks.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}</nav>
          <div><h3>Melbourne headquarters</h3><address>Suite 119, 370 St Kilda Road<br />Melbourne, VIC – 3004</address><div className="enterprise-footer-contact"><a href="tel:+61423297917">04 23297917</a><button onClick={() => copyToClipboard('04 23297917', 'Phone number')} aria-label="Copy phone number"><Copy size={15} /></button></div><div className="enterprise-footer-contact"><a href={`mailto:${siteEmail}`}>{siteEmail}</a><button onClick={() => copyToClipboard(siteEmail, 'Email address')} aria-label="Copy email address"><Copy size={15} /></button></div><Link href="/contact-us#offices">All office locations <ArrowUpRight size={15} /></Link></div>
          <div><h3>Follow</h3><a href="https://www.linkedin.com/company/ink-it-solutions/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/p/COHtKhYnnkD/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.youtube.com/channel/UC1lMXP3csPhCJnVyVsgC9DA" target="_blank" rel="noreferrer">YouTube</a><a href="https://www.facebook.com/inkitsol/" target="_blank" rel="noreferrer">Facebook</a></div>
        </div>
        <details className="enterprise-footer-services">
          <summary>Complete service directory</summary>
          <div>{CAPABILITY_FAMILIES.map((family) => <nav key={family.id} aria-label={family.name}><h3>{family.name}</h3>{family.services.map((service) => <Link key={service.name} href={service.href}>{service.name}</Link>)}</nav>)}</div>
        </details>
        <div className="enterprise-footer-bottom">
          <span>© INK IT Solutions. All rights reserved.</span>
          <Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms & Conditions</Link>
          <a href="https://partnerfinder.sap.com/profile/0001722919" target="_blank" rel="noreferrer">SAP Partner Profile</a><Link href="/services/peoplesoft">Oracle Partner</Link><a href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/" target="_blank" rel="noreferrer">ISO 27001 Registry</a>
          <button onClick={scrollToTop}>Back to top <ArrowUp size={15} /></button>
        </div>
      </div>
    </footer>
  );
}
