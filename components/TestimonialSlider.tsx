'use client';

import React, { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Mascot, Eyebrow } from '@/components/brand';

export interface TestimonialItem {
  id: string;
  quoteTitle: string;
  quote: string;
  client: string;
  role: string;
  logoSrc?: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'bapcor',
    quoteTitle: 'We all work as one',
    quote: 'We work in close partnership with the experts from SAP-INK partnership, who we’ve embedded into our continuous innovation processes. We see these experts as part of our team for SAP Service Cloud, and we all work as one with business stakeholders, partners, and on projects.',
    client: 'Bapcor',
    role: 'Digital Transformation Head',
    logoSrc: '/brand/logos/fujitsu.png',
  },
  {
    id: 'renaissance',
    quoteTitle: 'Excellent',
    quote: 'Renaissance has completed the HR transformation journey with SAP SuccessFactors implementation and running payroll for 8500++ employees. We are very proud to have gone with INK IT Solutions as our implementation partner for this project, who did an excellent job. Kudos to our cross functional project team from HR, Finance, IT and operations who worked really hard along with the INK IT Team.',
    client: 'Renaissance Services',
    role: 'Chief People Officer',
  },
  {
    id: 'titan-ict',
    quoteTitle: 'Simple, Collaborative & Cost Effective',
    quote: 'INK IT’s E3 CX Cloud is a great SAP solution which allows our Sales & Service teams to have a unified customer experience. We selected E3 CX Cloud, as we needed a simple to use, collaborative and cost effective solution to help solve three core problems – Have single source of truth for Customer Data, avoid multiple systems and connect Sales & Service as one.',
    client: 'Titan ICT',
    role: 'Sales Head',
    logoSrc: '/brand/logos/titan-ict.png',
  },
  {
    id: 'deakin',
    quoteTitle: 'Highly skilled, tremendous support',
    quote: 'INK IT Solutions has helped us in a spectrum of PeopleSoft services such as ad-hoc staffing, application support, enhancements, technical and functional consulting. Their team is highly skilled in HCM Global payroll and their support over the last year has been tremendous. We are glad to have them as our support partners. Their professionalism and pricing models are very competitive and hard to match.',
    client: 'Deakin University',
    role: 'Lead, HR System',
    logoSrc: '/brand/logos/deakin-university.png',
  },
  {
    id: 'electrolux',
    quoteTitle: 'Strong commitment',
    quote: 'It’s fantastic to hear about the close partnership between our experts and INK. Embedding INK experts into your continuous innovation processes shows a strong commitment to collaboration and leveraging expertise for the success of SAP CX Stack.',
    client: 'Electrolux',
    role: 'Technology Head',
    logoSrc: '/brand/logos/electroluxgroup.png',
  },
  {
    id: 'mitre10',
    quoteTitle: 'Expert guidance',
    quote: 'SAP technologies, along with expert guidance from INK CAS allowed us to quickly and effectively roll out the app with overall buy-in from everyone involved. We couldn’t ask for a better partner.',
    client: 'Mitre10',
    role: 'Senior Vice President of Development and Innovation',
  },
  {
    id: 'essity',
    quoteTitle: 'Practical excellence',
    quote: 'The collaboration with the INK CAS Team has also been significant for us, providing valuable practical excellence and expertise for upfront project delivery and platform operation, and Lenovo has also honed a team with vision and digital mindset.',
    client: 'Essity',
    role: 'Chief Information Officer',
    logoSrc: '/brand/logos/essity.png',
  },
  {
    id: 'zespri',
    quoteTitle: 'Professional team',
    quote: 'Thanks to INK IT CAS, we had a professional team to safeguard our transformation and digitalization journey based on SAP CX cloud.',
    client: 'Zespri',
    role: 'Principal Client Delivery Manager',
  },
];

function useReducedMotion(): boolean {
  const subscribe = useCallback((callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
  }, []);

  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function TestimonialSlider() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const isReducedMotion = useReducedMotion();
  const touchStartXRef = useRef<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  // Pause autoplay when off-screen or tab hidden
  useEffect(() => {
    const el = sliderRef.current;
    if (!el || typeof window === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);

    const handleVisibility = () => {
      if (document.hidden) {
        setIsVisible(false);
      } else {
        const rect = el.getBoundingClientRect();
        setIsVisible(rect.bottom > 0 && rect.top < window.innerHeight);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Autoplay (6s)
  useEffect(() => {
    if (isPaused || isReducedMotion || !isVisible) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [isPaused, isReducedMotion, isVisible, nextSlide]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  };

  // Touch Swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartXRef.current;
    if (deltaX > 40) {
      prevSlide();
    } else if (deltaX < -40) {
      nextSlide();
    }
    touchStartXRef.current = null;
  };

  const current = TESTIMONIALS[activeIdx];

  return (
    <div 
      ref={sliderRef}
      className="space-y-8 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Client Testimonial Slider"
    >
      {/* Eyebrow & Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Eyebrow className="justify-center" textColor="text-teal-800">
          The inside scoop
        </Eyebrow>
        <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight text-balance">
          Hear It Directly From Our Clients
        </h2>
      </div>

      {/* Main Testimonial Stage with Mascots on Left & Right */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-12 flex items-center justify-between gap-4">
        
        {/* Left Mascot (Subtle Bob) */}
        <div 
          aria-hidden="true"
          className="hidden md:flex flex-col items-center justify-center shrink-0 w-20 lg:w-28 transition-transform pointer-events-none"
          style={{
            animation: isReducedMotion ? 'none' : 'mascot-bob-left 3.2s ease-in-out infinite',
          }}
        >
          <Mascot state="wave" size={80} lookAtPointer={true} />
        </div>

        {/* Center Testimonial Card */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="flex-1 rounded-3xl bg-[#fdfbf7] border border-black/[0.08] p-6 sm:p-10 lg:p-12 shadow-sm relative overflow-hidden transition-all duration-300"
        >
          <Quote className="w-10 h-10 sm:w-12 sm:h-12 text-[#22A9A2]/30 mb-4" />

          {/* Testimonial Headline */}
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-3 tracking-tight">
            “{current.quoteTitle}”
          </h3>

          {/* Quote Body in Display Font */}
          <p className="font-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-[62ch]">
            {current.quote}
          </p>

          {/* Client Footer with Logo & Role */}
          <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {current.logoSrc && (
                <div className="w-12 h-12 rounded-full bg-white border border-black/[0.08] p-1.5 flex items-center justify-center shrink-0 shadow-2xs">
                  <Image
                    src={current.logoSrc}
                    alt={current.client}
                    width={36}
                    height={24}
                    sizes="36px"
                    className="object-contain max-h-7 max-w-[80%]"
                  />
                </div>
              )}
              <div>
                <h4 className="font-sans font-bold text-slate-900 text-sm sm:text-base">
                  {current.client}
                </h4>
                <p className="font-sans text-xs sm:text-sm text-slate-600">
                  {current.role}
                </p>
              </div>
            </div>

            {/* Prev / Next Arrow Controls (min-h-[44px] min-w-[44px]) */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-black/[0.1] text-slate-700 hover:text-[#007f74] hover:border-[#007f74] flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-full bg-white border border-black/[0.1] text-slate-700 hover:text-[#007f74] hover:border-[#007f74] flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Mascot (Subtle Bob) */}
        <div 
          aria-hidden="true"
          className="hidden md:flex flex-col items-center justify-center shrink-0 w-20 lg:w-28 transition-transform pointer-events-none"
          style={{
            animation: isReducedMotion ? 'none' : 'mascot-bob-right 3.6s ease-in-out infinite',
          }}
        >
          <Mascot state="think" size={80} lookAtPointer={true} />
        </div>
      </div>

      {/* Progress Dots Indicator (min 44px tap targets) */}
      <div 
        role="tablist" 
        aria-label="Testimonial pagination"
        className="flex items-center justify-center gap-1 pt-2"
      >
        {TESTIMONIALS.map((t, idx) => {
          const isActive = activeIdx === idx;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              aria-label={`Jump to testimonial ${idx + 1}: ${t.client}`}
              onClick={() => setActiveIdx(idx)}
              className="p-2 flex items-center justify-center min-w-[44px] min-h-[44px] cursor-pointer"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  isActive 
                    ? 'w-8 bg-[#007f74]' 
                    : 'w-2.5 bg-black/[0.15] hover:bg-black/[0.3]'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* CSS Keyframes for Subtle Mascot Bobbing */}
      <style jsx global>{`
        @keyframes mascot-bob-left {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-7px) rotate(1deg); }
        }
        @keyframes mascot-bob-right {
          0%, 100% { transform: translateY(0px) rotate(1deg); }
          50% { transform: translateY(-8px) rotate(-1deg); }
        }
      `}</style>
    </div>
  );
}
