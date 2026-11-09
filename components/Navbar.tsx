'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  Cpu, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Search
} from 'lucide-react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 pointer-events-auto border ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl border-black/[0.08] shadow-[0_10px_35px_-5px_rgba(0,0,0,0.06)] py-3 px-5 sm:px-6'
            : 'bg-white/70 backdrop-blur-md border-black/[0.06] shadow-sm py-3.5 px-5 sm:px-6'
        } flex items-center justify-between`}
      >
        {/* Brand Logo */}
        <Link 
          href="/" 
          className="group flex items-center gap-3 transition-opacity hover:opacity-95"
        >
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-[#00a397] to-[#1976d2] p-[1.5px] shadow-sm">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center font-bold text-base tracking-tighter">
              <span className="text-[#00a397]">IN</span><span className="text-[#18181b]">K</span>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold tracking-wider text-slate-900 uppercase">
                Ink IT Solutions
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#00a397] animate-pulse" />
            </div>
            <span className="text-[10px] font-mono tracking-tight text-slate-500 hidden sm:inline">
              SAP Gold Partner · Enterprise Cloud
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {/* Services Dropdown Trigger */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              onClick={() => setServicesDropdown(!servicesDropdown)}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
                pathname?.startsWith('/services')
                  ? 'text-[#00a397] bg-[#00a397]/10'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
              }`}
              aria-expanded={servicesDropdown}
            >
              Services
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-[#00a397]' : ''}`} />
            </button>

            {/* Mega Dropdown */}
            {servicesDropdown && (
              <div 
                className="absolute top-full left-0 mt-2 w-[580px] p-4 rounded-2xl bg-white border border-black/[0.08] shadow-[0_25px_60px_rgba(0,0,0,0.12)] backdrop-blur-2xl grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <Link
                  href="/services/sap-s-4-hana"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f9f8] border border-transparent hover:border-[#00a397]/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-[#00a397]/10 text-[#00a397] group-hover:bg-[#00a397]/20 transition-colors">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
                      SAP S/4HANA Cloud
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Clean Core ERP migration, Greenfield & Brownfield delivery.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/sap-joule-service"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f0f5fa] border border-transparent hover:border-blue-500/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-blue-500/10 text-[#1976d2] group-hover:bg-blue-500/20 transition-colors">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#1976d2] transition-colors">
                      SAP Joule & Business AI
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Enterprise generative AI copilot grounded in SAP data.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/sap-sales-service-cloud"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f9f8] border border-transparent hover:border-[#00a397]/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-teal-500/10 text-teal-600 group-hover:bg-teal-500/20 transition-colors">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
                      SAP CX & Commerce
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Sales Cloud, Service Cloud, Emarsys MarTech & CDP.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/sap-btp-service"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f5f9f8] border border-transparent hover:border-[#00a397]/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-[#00a397]/10 text-[#00a397] group-hover:bg-[#00a397]/20 transition-colors">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#00a397] transition-colors">
                      SAP BTP Innovation Hub
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Side-by-side cloud extensions, API mesh & integrations.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services/peoplesoft"
                  className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f2f7f4] border border-transparent hover:border-[#41704c]/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-[#41704c]/10 text-[#41704c] group-hover:bg-[#41704c]/20 transition-colors">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#41704c] transition-colors">
                      PeopleSoft & Payroll CoE
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                      Campus Solutions, STP Phase 2 & Continuous Delivery.
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#00a397]/10 hover:bg-[#00a397]/20 border border-[#00a397]/20 transition-all group"
                >
                  <div>
                    <span className="text-xs font-bold text-[#00a397]">
                      Explore All 45 Capabilities →
                    </span>
                    <p className="text-[10px] text-slate-600">
                      Full enterprise matrix & solutions
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#00a397] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            )}
          </div>

          {/* Products */}
          <Link
            href="/products"
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
              pathname?.startsWith('/products')
                ? 'text-[#00a397] bg-[#00a397]/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
            }`}
          >
            Products
          </Link>

          {/* Case Studies */}
          <Link
            href="/case-study"
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
              pathname?.startsWith('/case-study')
                ? 'text-[#00a397] bg-[#00a397]/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
            }`}
          >
            Case Studies
          </Link>

          {/* Global Competency Centre */}
          <Link
            href="/gcc"
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
              pathname?.startsWith('/gcc')
                ? 'text-[#00a397] bg-[#00a397]/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
            }`}
          >
            GCC Hub
          </Link>

          {/* About Us */}
          <Link
            href="/about-us"
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
              pathname === '/about-us'
                ? 'text-[#00a397] bg-[#00a397]/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
            }`}
          >
            About
          </Link>

          {/* Blog */}
          <Link
            href="/blog"
            className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors ${
              pathname?.startsWith('/blog')
                ? 'text-[#00a397] bg-[#00a397]/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-black/[0.03]'
            }`}
          >
            Insights
          </Link>
        </div>

        {/* Right CTA Actions */}
        <div className="flex items-center gap-2.5">
          {/* Quick Search Shortcut */}
          <button
            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
            className="hidden md:inline-flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-mono text-slate-600 hover:text-slate-900 bg-black/[0.03] hover:bg-black/[0.06] border border-black/[0.06] transition-all"
            title="Global Search (Ctrl+K / Cmd+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#00a397]" />
            <span className="text-[10px] hidden xl:inline">Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white text-[9px] text-slate-500 border border-black/10 shadow-xs">⌘K</kbd>
          </button>

          <Link
            href="/contact-us#consultation"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide text-slate-700 hover:text-slate-900 bg-black/[0.03] hover:bg-black/[0.06] border border-black/[0.06] transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#00a397]" />
            <span>Consultation</span>
          </Link>

          <Link
            href="/contact-us"
            className="hidden sm:inline-flex relative group items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold tracking-wide text-white bg-gradient-to-r from-[#00a397] to-[#1976d2] hover:opacity-90 shadow-sm transition-all overflow-hidden"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-black/[0.05] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 max-w-7xl mx-auto rounded-2xl bg-white/95 border border-black/[0.08] shadow-2xl backdrop-blur-2xl p-5 pointer-events-auto animate-in fade-in duration-150">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03] flex items-center justify-between"
            >
              <span>Services (45 Capabilities)</span>
              <span className="text-[10px] font-mono text-[#00a397] bg-[#00a397]/10 px-2 py-0.5 rounded font-semibold">
                SAP Suite
              </span>
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              Products (ChatINK & SAPBlox)
            </Link>
            <Link
              href="/case-study"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              Case Studies & Portfolio
            </Link>
            <Link
              href="/gcc"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              Global Competency Centre (GCC)
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              About & Global Footprint
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-800 hover:bg-black/[0.03]"
            >
              Insights & Awards
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#00a397] hover:bg-[#00a397]/10 mt-2"
            >
              Contact Us & Offices →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
