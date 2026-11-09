'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, 
  X, 
  ArrowRight
} from 'lucide-react';
import { servicesData } from '@/data/services';
import { productsData } from '@/data/products';
import { caseStudiesData } from '@/data/case-studies';
import { globalOffices } from '@/data/company';

interface SearchResult {
  id: string;
  title: string;
  category: 'Service' | 'Product' | 'Case Study' | 'Global Office' | 'Action';
  url: string;
  snippet: string;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();

  // Listen for Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Aggregate searchable items
  const allItems: SearchResult[] = [
    // Quick Actions
    {
      id: 'action-consultation',
      title: 'Schedule Executive Architecture Consultation',
      category: 'Action',
      url: '/contact-us#consultation',
      snippet: 'Book a 1-on-1 strategy session with a Principal Enterprise Architect'
    },
    {
      id: 'action-contact',
      title: 'Contact Melbourne Global Headquarters',
      category: 'Action',
      url: '/contact-us',
      snippet: 'Suite 119, 370 St Kilda Road, Melbourne, VIC · +61 423 29 7917'
    },
    // Products
    ...productsData.map((p) => ({
      id: `prod-${p.id}`,
      title: `${p.name} — ${p.headline}`,
      category: 'Product' as const,
      url: `/products/${p.id}`,
      snippet: p.summary
    })),
    // Services
    ...servicesData.map((s) => ({
      id: `serv-${s.slug}`,
      title: s.title,
      category: 'Service' as const,
      url: `/services/${s.slug}`,
      snippet: s.description
    })),
    // Case Studies
    ...caseStudiesData.map((c) => ({
      id: `case-${c.slug}`,
      title: `${c.client} — ${c.title}`,
      category: 'Case Study' as const,
      url: `/case-study/${c.slug}`,
      snippet: c.summary
    })),
    // Offices
    ...globalOffices.map((o) => ({
      id: `off-${o.id}`,
      title: `${o.name} (${o.city}, ${o.country})`,
      category: 'Global Office' as const,
      url: '/about-us#offices',
      snippet: `${o.typeLabel} · ${o.address}`
    }))
  ];

  const filteredItems = query.trim() === ''
    ? allItems.slice(0, 8)
    : allItems.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.snippet.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 10);

  const handleSelect = (url: string) => {
    setIsOpen(false);
    setQuery('');
    router.push(url);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/40 backdrop-blur-md animate-in fade-in duration-150"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white border border-black/[0.1] shadow-[0_25px_70px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-black/[0.06] bg-[#f8f7f4]">
          <Search className="w-5 h-5 text-[#00a397] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search 45 capabilities, products (ChatINK, SAPBlox), case studies, offices... (or Esc to close)"
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-black/[0.05] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
          {filteredItems.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.url)}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`w-full text-left p-3 rounded-2xl flex items-start justify-between gap-3 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#f0f7f5] border border-[#00a397]/30 text-slate-900'
                    : 'text-slate-700 hover:bg-[#f8f7f4] border border-transparent'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase tracking-wider font-semibold ${
                      item.category === 'Service' ? 'bg-[#00a397]/10 text-[#00a397] border border-[#00a397]/20' :
                      item.category === 'Product' ? 'bg-[#1976d2]/10 text-[#1976d2] border border-[#1976d2]/20' :
                      item.category === 'Case Study' ? 'bg-[#41704c]/10 text-[#41704c] border border-[#41704c]/20' :
                      item.category === 'Global Office' ? 'bg-sky-500/10 text-sky-700 border border-sky-500/20' :
                      'bg-amber-500/10 text-amber-700 border border-amber-500/20'
                    }`}>
                      {item.category}
                    </span>
                    <h4 className="text-xs font-bold text-slate-900 truncate max-w-md">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1 pl-0.5">
                    {item.snippet}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#00a397] shrink-0 mt-2 opacity-60 group-hover:opacity-100" />
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="text-center py-12 space-y-2">
              <p className="text-xs text-slate-500">No enterprise capabilities found matching &quot;{query}&quot;.</p>
              <button
                onClick={() => handleSelect('/services')}
                className="text-xs text-[#00a397] hover:underline font-semibold cursor-pointer"
              >
                Browse All 45 Capabilities →
              </button>
            </div>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-5 py-2.5 bg-[#f8f7f4] border-t border-black/[0.06] flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Navigate with mouse or Esc to dismiss</span>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-black/[0.05] border border-black/[0.05] text-slate-700 font-semibold">⌘K / Ctrl+K</span>
            <span>Global Command Line</span>
          </div>
        </div>
      </div>
    </div>
  );
}
