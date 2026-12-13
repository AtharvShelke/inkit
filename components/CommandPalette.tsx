'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { usePageTransition } from '@/components/transition';
import { 
  Search, 
  X, 
  ArrowRight,
  ExternalLink,
  Compass
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { productsData } from '@/data/products';
import { caseStudiesData } from '@/data/case-studies';
import { globalOffices } from '@/data/company';
import { scrollDirector } from './experience/ScrollDirector';

interface SearchResult {
  id: string;
  title: string;
  category: 'Chapter' | 'Service' | 'Product' | 'Case Study' | 'Article' | 'Global Office' | 'Action' | 'External';
  url: string;
  snippet: string;
}

export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('inkit-open-command-palette'));
  }
}

export function CommandPalette() {
  const pathname = usePathname() || '/';
  const isLight = pathname !== '/';
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [liveData, setLiveData] = useState<{
    services?: Array<{ title: string; slug: string; category: string; tagline?: string }>;
    caseStudies?: Array<{ title: string; slug: string; client?: string | null; industry?: string | null }>;
    blogPosts?: Array<{ title: string; slug: string; categoryName?: string | null }>;
  } | null>(null);

  useEffect(() => {
    if (!isOpen || liveData) return;
    let active = true;
    fetch('/api/public/homepage')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setLiveData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, liveData]);
  const { navigate } = usePageTransition();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Listen for Ctrl+K or Cmd+K and custom event
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setIsOpen(false);
      }
    };

    const handleOpenEvent = () => setIsOpen(true);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('inkit-open-command-palette', handleOpenEvent);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('inkit-open-command-palette', handleOpenEvent);
    };
  }, [isOpen]);

  // Focus input when opened & focus trap
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Aggregate searchable items (§E4)
  const allItems: SearchResult[] = [
    // 9 Chapters (§4.1)
    {
      id: 'chapter-0',
      title: 'Chapter 1: Let’s do it Together (Hero & Overview)',
      category: 'Chapter',
      url: '#chapter-0',
      snippet: 'Join us in redefining service excellence. Welcome to Ink IT Solutions.',
    },
    {
      id: 'chapter-1',
      title: 'Chapter 2: INK IT SOLUTIONS (Welcome & Our Story)',
      category: 'Chapter',
      url: '#chapter-1',
      snippet: 'Global IT consulting company specializing in enterprise cloud applications.',
    },
    {
      id: 'chapter-2',
      title: 'Chapter 3: Discover What We Do (Capabilities & Services)',
      category: 'Chapter',
      url: '#chapter-2',
      snippet: 'Customer Experience, Core ERP, Enterprise Cloud, System Integration.',
    },
    {
      id: 'chapter-3',
      title: 'Chapter 4: Premium Packaged Solutions',
      category: 'Chapter',
      url: '#chapter-3',
      snippet: 'PeopleSoft Pre-built Tools & HR Imprint SAP Qualified Package.',
    },
    {
      id: 'chapter-4',
      title: 'Chapter 5: Why Choose Us?',
      category: 'Chapter',
      url: '#chapter-4',
      snippet: 'Around the Clock Support, Swift Implementation, ROI Driven, Customer Focused.',
    },
    {
      id: 'chapter-5',
      title: 'Chapter 6: The Inside Scoop (Enterprise Proof & Testimonials)',
      category: 'Chapter',
      url: '#chapter-5',
      snippet: '300+ consultants, 30+ packages, 45+ POCs, 50+ clients across ANZ and global.',
    },
    {
      id: 'chapter-6',
      title: 'Chapter 7: Our clients (Logo Wall & Verified Clients)',
      category: 'Chapter',
      url: '#chapter-6',
      snippet: 'Verified enterprise clients across ANZ and globally with interactive testimonials.',
    },
    {
      id: 'chapter-7',
      title: 'Chapter 8: Partners & accreditations',
      category: 'Chapter',
      url: '#chapter-7',
      snippet: 'SAP Gold Partner, Maturity Award Winner 2025, Oracle Partner, ISO 27001.',
    },
    {
      id: 'chapter-8',
      title: 'Chapter 9: Experience Premium and Personalised Consultations',
      category: 'Chapter',
      url: '#chapter-8',
      snippet: 'Connect with our executive advisors and Melbourne global headquarters.',
    },
    // Core Navigation & Story
    {
      id: 'nav-story',
      title: 'Our Story & Milestones (2014 – 2026)',
      category: 'Action',
      url: '/our-story',
      snippet: 'From our founding in Melbourne to SAP Gold Partner and global delivery centres.',
    },
    {
      id: 'nav-contact',
      title: 'Contact Us & Global Delivery Offices',
      category: 'Action',
      url: '/contact-us',
      snippet: 'Melbourne HQ, Adelaide, Sydney, India, UAE, Malaysia, and USA advisory desks.',
    },
    {
      id: 'nav-careers',
      title: 'Careers at Ink IT Solutions',
      category: 'External',
      url: 'https://careers.inkitsolutions.com.au/',
      snippet: 'Explore open positions and join our global enterprise consulting team.',
    },
    // Products
    ...productsData.map((p) => ({
      id: `prod-${p.id}`,
      title: `${p.name} — ${p.headline}`,
      category: 'Product' as const,
      url: `/products/${p.id}`,
      snippet: p.summary,
    })),
    // Services (DB-live with static fallback)
    ...(liveData?.services?.length
      ? liveData.services.map((s) => ({
          id: `serv-${s.slug}`,
          title: s.title,
          category: 'Service' as const,
          url: `/services/${s.slug}`,
          snippet: s.tagline || s.category,
        }))
      : servicesData.map((s) => ({
          id: `serv-${s.slug}`,
          title: s.title,
          category: 'Service' as const,
          url: `/services/${s.slug}`,
          snippet: s.description,
        }))),
    // Case Studies (DB-live with static fallback)
    ...(liveData?.caseStudies?.length
      ? liveData.caseStudies.map((c) => ({
          id: `case-${c.slug}`,
          title: `${c.client ? `${c.client} — ` : ''}${c.title}`,
          category: 'Case Study' as const,
          url: `/case-study/${c.slug}`,
          snippet: c.industry || 'Enterprise transformation case study',
        }))
      : caseStudiesData.map((c) => ({
          id: `case-${c.slug}`,
          title: `${c.client} — ${c.title}`,
          category: 'Case Study' as const,
          url: `/case-study/${c.slug}`,
          snippet: c.summary,
        }))),
    // Blog & Insights (DB-live)
    ...(liveData?.blogPosts?.length
      ? liveData.blogPosts.map((b) => ({
          id: `blog-${b.slug}`,
          title: b.title,
          category: 'Article' as const,
          url: `/blog/${b.slug}`,
          snippet: b.categoryName || 'Enterprise insight & release note',
        }))
      : []),
    // Offices
    ...globalOffices.map((o) => ({
      id: `off-${o.id}`,
      title: `${o.name} (${o.city}, ${o.country})`,
      category: 'Global Office' as const,
      url: '/about-us#offices',
      snippet: `${o.typeLabel || o.categoryLabel} · ${o.address}`,
    })),
  ];

  const filteredItems =
    query.trim() === ''
      ? allItems.slice(0, 8)
      : allItems
          .filter(
            (item) =>
              item.title.toLowerCase().includes(query.toLowerCase()) ||
              item.snippet.toLowerCase().includes(query.toLowerCase()) ||
              item.category.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 10);

  const handleSelect = (url: string) => {
    setIsOpen(false);
    setQuery('');
    if (url.startsWith('#chapter-')) {
      const idx = parseInt(url.replace('#chapter-', ''), 10);
      if (typeof window !== 'undefined' && window.location.pathname === '/') {
        scrollDirector.scrollToChapter(idx);
      } else {
        navigate(`/?chapter=${idx + 1}`);
      }
    } else if (url.startsWith('http')) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      navigate(url);
    }
  };

  // Keyboard navigation inside dialog (ArrowUp, ArrowDown, Enter)
  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex].url);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`command-palette-backdrop fixed inset-0 z-[1000] flex items-start justify-center pt-20 px-4 backdrop-blur-md animate-in fade-in duration-150 ${
        isLight ? 'bg-slate-900/30' : 'bg-black/60'
      }`}
      onClick={() => setIsOpen(false)}
      role="presentation"
    >
      <div
        ref={dialogRef}
        id="command-palette-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command search palette"
        className={`w-full max-w-2xl rounded-3xl backdrop-blur-2xl overflow-hidden flex flex-col border ${
          isLight
            ? 'bg-white/95 border-slate-200 shadow-[0_25px_70px_rgba(15,23,42,0.18)] text-slate-900'
            : 'bg-black/90 border-white/15 shadow-[0_25px_70px_rgba(0,0,0,0.8)] text-[#F4F7FA]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input Bar */}
        <div
          className={`flex items-center gap-3 px-5 py-4 border-b ${
            isLight ? 'border-slate-200 bg-slate-50/80' : 'border-white/10 bg-black/60'
          }`}
        >
          <Search className="w-5 h-5 text-[#22A9A2] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search chapters, 25 services, products, story, contact... (or Esc to close)"
            className={`w-full bg-transparent text-sm placeholder-slate-400 focus:outline-none ${
              isLight ? 'text-slate-900' : 'text-white'
            }`}
            aria-autocomplete="list"
            aria-controls="command-palette-results"
          />
          <button
            onClick={() => setIsOpen(false)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isLight
                ? 'text-slate-400 hover:text-slate-900 hover:bg-slate-200/70'
                : 'text-slate-400 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Close command search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div id="command-palette-results" role="listbox" className="max-h-[380px] overflow-y-auto p-2 space-y-1">
          {filteredItems.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(item.url)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left p-3 rounded-2xl flex items-start justify-between gap-3 transition-all cursor-pointer ${
                  isLight
                    ? isSelected
                      ? 'bg-[#22A9A2]/10 border border-[#22A9A2]/35 text-slate-900 shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100/80 border border-transparent'
                    : isSelected
                      ? 'bg-white/10 border border-[#22A9A2]/40 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-sans px-2.5 py-0.5 rounded-full font-medium border ${
                        isLight
                          ? item.category === 'Chapter'
                            ? 'bg-[#22A9A2]/15 text-[#00857b] border-[#22A9A2]/30'
                            : item.category === 'Service'
                            ? 'bg-teal-50 text-teal-700 border-teal-200'
                            : item.category === 'Product'
                            ? 'bg-blue-50 text-blue-700 border-blue-200'
                            : item.category === 'Case Study'
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : item.category === 'Global Office'
                            ? 'bg-sky-50 text-sky-700 border-sky-200'
                            : item.category === 'External'
                            ? 'bg-violet-50 text-violet-700 border-violet-200'
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                          : item.category === 'Chapter'
                            ? 'bg-[#22A9A2]/20 text-[#65DCD0] border-[#22A9A2]/30'
                            : item.category === 'Service'
                            ? 'bg-teal-500/10 text-teal-300 border-teal-500/20'
                            : item.category === 'Product'
                            ? 'bg-blue-500/10 text-blue-300 border-blue-500/20'
                            : item.category === 'Case Study'
                            ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                            : item.category === 'Global Office'
                            ? 'bg-sky-500/10 text-sky-300 border-sky-500/20'
                            : item.category === 'External'
                            ? 'bg-violet-500/10 text-violet-300 border-violet-500/20'
                            : 'bg-amber-500/10 text-amber-300 border-amber-500/20'
                      }`}
                    >
                      {item.category}
                    </span>
                    <h4 className={`text-xs sm:text-sm font-semibold truncate max-w-md ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      {item.title}
                    </h4>
                  </div>
                  <p className={`text-xs line-clamp-1 pl-0.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    {item.snippet}
                  </p>
                </div>
                {item.category === 'External' ? (
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0 mt-2 opacity-60" />
                ) : item.category === 'Chapter' ? (
                  <Compass className="w-4 h-4 text-[#22A9A2] shrink-0 mt-2 opacity-80" />
                ) : (
                  <ArrowRight className="w-4 h-4 text-[#22A9A2] shrink-0 mt-2 opacity-60" />
                )}
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="text-center py-12 space-y-2">
              <p className={`text-xs ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>No capabilities found matching &quot;{query}&quot;.</p>
              <button
                onClick={() => handleSelect('/services')}
                className="text-xs text-[#00857b] hover:underline font-semibold cursor-pointer"
              >
                Browse All Services →
              </button>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div
          className={`px-5 py-2.5 border-t flex items-center justify-between text-xs font-sans ${
            isLight ? 'bg-slate-50 border-slate-200 text-slate-500' : 'bg-[#071320] border-white/10 text-slate-400'
          }`}
        >
          <span>Navigate with ↑ / ↓ or Esc to dismiss</span>
          <div className="flex items-center gap-2">
            <span
              className={`px-1.5 py-0.5 rounded border font-medium ${
                isLight ? 'bg-white border-slate-200 text-slate-700' : 'bg-white/10 border-white/10 text-white'
              }`}
            >
              ⌘K / Ctrl+K
            </span>
            <span>Global Search</span>
          </div>
        </div>
      </div>
    </div>
  );
}
