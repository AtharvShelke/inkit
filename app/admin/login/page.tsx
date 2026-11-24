'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      router.push('/admin');
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-sm">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#22A9A2] text-white font-bold text-lg shadow-2xs mb-2.5">
            i
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            INK IT Solutions CMS
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Sign in to access corporate publishing, media & visitor analytics
          </p>
        </div>

        {/* Card */}
        <div className="bg-white py-6 px-5 sm:px-6 shadow-2xs border border-slate-200/80 rounded-lg">
          {error && (
            <div className="mb-4 p-2.5 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-3.5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Corporate Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@inkitsolutions.com.au"
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 placeholder:text-slate-400 bg-white"
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-8 pr-2.5 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 placeholder:text-slate-400 bg-white"
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-1 flex items-center justify-center gap-1.5 h-8 px-3 rounded-md shadow-2xs text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating…</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Pill selector */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-[#22A9A2]" />
              <span>Quick Login (Role Presets)</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleDemoFill('admin@inkitsolutions.com.au', 'InkItAdmin2026!')}
                className="text-left p-1.5 rounded-md border border-slate-200 hover:border-[#22A9A2] hover:bg-teal-50/20 transition-colors"
              >
                <span className="font-medium text-slate-800 block">Super Admin</span>
                <span className="text-slate-400 font-mono truncate block">admin@inkit…</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('content@inkitsolutions.com.au', 'InkItContent2026!')}
                className="text-left p-1.5 rounded-md border border-slate-200 hover:border-[#22A9A2] hover:bg-teal-50/20 transition-colors"
              >
                <span className="font-medium text-slate-800 block">Content Admin</span>
                <span className="text-slate-400 font-mono truncate block">content@inkit…</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('analyst@inkitsolutions.com.au', 'InkItAnalyst2026!')}
                className="text-left p-1.5 rounded-md border border-slate-200 hover:border-[#22A9A2] hover:bg-teal-50/20 transition-colors"
              >
                <span className="font-medium text-slate-800 block">BI Analyst</span>
                <span className="text-slate-400 font-mono truncate block">analyst@inkit…</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('marketing@inkitsolutions.com.au', 'InkItMarketing2026!')}
                className="text-left p-1.5 rounded-md border border-slate-200 hover:border-[#22A9A2] hover:bg-teal-50/20 transition-colors"
              >
                <span className="font-medium text-slate-800 block">Marketing</span>
                <span className="text-slate-400 font-mono truncate block">marketing@inkit…</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Protected by scrypt cryptographic key derivation
          </p>
        </div>
      </div>
    </div>
  );
}
