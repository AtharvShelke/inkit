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
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#22A9A2] text-white font-bold text-xl shadow-sm mb-3">
            i
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            INK IT Solutions CMS
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Sign in to access corporate publishing, media & visitor analytics
          </p>
        </div>

        {/* Card */}
        <div className="bg-white py-8 px-6 shadow-sm border border-slate-200 rounded-xl sm:px-10">
          {error && (
            <div className="mb-5 p-3 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Corporate Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@inkitsolutions.com.au"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] focus:border-transparent text-slate-900 placeholder:text-slate-400 bg-white"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#22A9A2] focus:border-transparent text-slate-900 placeholder:text-slate-400 bg-white"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#22A9A2] hover:bg-[#1b8c86] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#22A9A2] transition-colors disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Credentials Pill selector */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3 h-3 text-[#22A9A2]" />
              <span>Quick Login (Role Presets)</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleDemoFill('admin@inkitsolutions.com.au', 'InkItAdmin2026!')}
                className="text-left p-2 rounded border border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 transition-colors"
              >
                <span className="font-semibold text-slate-800 block">Super Admin</span>
                <span className="text-[10px] text-slate-400 truncate block">admin@inkitsolutions...</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('content@inkitsolutions.com.au', 'InkItContent2026!')}
                className="text-left p-2 rounded border border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 transition-colors"
              >
                <span className="font-semibold text-slate-800 block">Content Admin</span>
                <span className="text-[10px] text-slate-400 truncate block">content@inkitsolutions...</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('analyst@inkitsolutions.com.au', 'InkItAnalyst2026!')}
                className="text-left p-2 rounded border border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 transition-colors"
              >
                <span className="font-semibold text-slate-800 block">BI Analyst</span>
                <span className="text-[10px] text-slate-400 truncate block">analyst@inkitsolutions...</span>
              </button>
              <button
                type="button"
                onClick={() => handleDemoFill('marketing@inkitsolutions.com.au', 'InkItMarketing2026!')}
                className="text-left p-2 rounded border border-slate-200 hover:border-teal-400 hover:bg-teal-50/50 transition-colors"
              >
                <span className="font-semibold text-slate-800 block">Marketing</span>
                <span className="text-[10px] text-slate-400 truncate block">marketing@inkitsolutions...</span>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Protected by scrypt cryptographic key derivation & session tokens
          </p>
        </div>
      </div>
    </div>
  );
}

