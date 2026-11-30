'use client';

import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOTION } from '@/lib/motion';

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

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={MOTION.springs.snappy}
          className="toast-notification fixed bottom-8 left-1/2 -translate-x-1/2 z-[10000] pointer-events-none flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#081322]/90 border border-[#22A9A2]/35 text-[#F4F7FA] text-xs font-sans font-medium shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-2xl backdrop-saturate-150"
        >
          <span className="w-4 h-4 rounded-full bg-[#22A9A2]/20 text-[#65DCD0] flex items-center justify-center shrink-0">
            <Check className="w-2.5 h-2.5" />
          </span>
          <span>{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
