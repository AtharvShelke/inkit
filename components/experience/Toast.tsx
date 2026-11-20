'use client';

import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

export function showToast(message: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('inkit-toast', { detail: { message } }));
  }
}

export function ToastContainer() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const handleToast = (e: Event) => {
      const custom = e as CustomEvent<{ message: string }>;
      const msg = custom.detail?.message || 'Copied';
      setToast({ id: Date.now(), message: msg });

      clearTimeout(timer);
      timer = setTimeout(() => {
        setToast(null);
      }, 2500);
    };

    window.addEventListener('inkit-toast', handleToast);
    return () => {
      window.removeEventListener('inkit-toast', handleToast);
      clearTimeout(timer);
    };
  }, []);

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast-notification fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] pointer-events-none flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#050B17]/95 border border-[#22A9A2]/40 text-[#F4F7FA] text-xs font-sans font-medium shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-200"
    >
      <span className="w-4 h-4 rounded-full bg-[#22A9A2]/20 text-[#65DCD0] flex items-center justify-center shrink-0">
        <Check className="w-2.5 h-2.5" />
      </span>
      <span>{toast.message}</span>
    </div>
  );
}
