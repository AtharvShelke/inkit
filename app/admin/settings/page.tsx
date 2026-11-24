'use client';

import React, { useEffect, useState } from 'react';
import {
  Save,
  Bell,
  Building,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Settings State
  const [companyName, setCompanyName] = useState('INK IT Solutions');
  const [contactEmail, setContactEmail] = useState('info@inkitsolutions.com.au');
  const [phone, setPhone] = useState('+61 3 9000 0000');
  const [address, setAddress] = useState('Level 4, 150 Collins Street, Melbourne VIC 3000');
  const [cleanCoreCommitment, setCleanCoreCommitment] = useState('100% Extensible Clean Core Architectures on SAP BTP');

  // Announcement Banner
  const [announcementId, setAnnouncementId] = useState<string | null>(null);
  const [announcementMsg, setAnnouncementMsg] = useState('Explore our SAP Joule and AI agent capabilities');
  const [announcementLink, setAnnouncementLink] = useState('/case-study');
  const [announcementLinkText, setAnnouncementLinkText] = useState('Read Case Studies');
  const [announcementBadge, setAnnouncementBadge] = useState('NEW');
  const [announcementActive, setAnnouncementActive] = useState(false);
  const [announcementType, setAnnouncementType] = useState('info');

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.settings)) {
          for (const s of data.settings) {
            if (s.key === 'company_name') setCompanyName(s.value);
            if (s.key === 'contact_email') setContactEmail(s.value);
            if (s.key === 'phone') setPhone(s.value);
            if (s.key === 'address') setAddress(s.value);
            if (s.key === 'clean_core') setCleanCoreCommitment(s.value);
          }
        }
        if (Array.isArray(data.announcements) && data.announcements.length > 0) {
          const ann = data.announcements[0];
          setAnnouncementId(ann.id);
          setAnnouncementMsg(ann.message);
          setAnnouncementLink(ann.link || '');
          setAnnouncementLinkText(ann.linkText || '');
          setAnnouncementBadge(ann.badgeText || 'NEW');
          setAnnouncementActive(Boolean(ann.isActive));
          setAnnouncementType(ann.type || 'info');
        }
      }
    } catch (err) {
      console.error('Failed to load settings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    const payload = {
      settings: [
        { key: 'company_name', value: companyName, description: 'Official Legal Company Name' },
        { key: 'contact_email', value: contactEmail, description: 'Main Inbound Inquiry Email' },
        { key: 'phone', value: phone, description: 'Corporate Phone Line' },
        { key: 'address', value: address, description: 'Headquarters Address' },
        { key: 'clean_core', value: cleanCoreCommitment, description: 'Clean Core ERP Guarantee' },
      ],
      announcement: {
        id: announcementId || undefined,
        message: announcementMsg,
        link: announcementLink,
        linkText: announcementLinkText,
        badgeText: announcementBadge,
        isActive: announcementActive,
        type: announcementType,
      },
    };

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to update settings');
      setMessage({ type: 'success', text: 'Website settings updated successfully.' });
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error updating settings.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-12 text-center text-xs text-slate-500">
        <div className="w-6 h-6 border-2 border-[#22A9A2] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
        Loading site configuration…
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Stripe-style Compact Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/80">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Site Settings & Controls
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure global website parameters, announcements, contact endpoints, and branding.
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs disabled:opacity-50"
        >
          <Save className="w-3.5 h-3.5" />
          <span>{saving ? 'Saving…' : 'Save Settings'}</span>
        </button>
      </div>

      {message && (
        <div
          className={`p-2.5 rounded-md text-xs flex items-center gap-2 border ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-red-50 text-red-800 border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-600" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        {/* Announcement Banner */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Bell className="w-3.5 h-3.5 text-[#22A9A2]" />
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Top Announcement Banner</h2>
            </div>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={announcementActive}
                onChange={(e) => setAnnouncementActive(e.target.checked)}
                className="rounded border-slate-300 text-[#22A9A2] focus:ring-[#22A9A2] w-3.5 h-3.5"
              />
              Enable Banner on Website
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="sm:col-span-1">
              <label className="block text-xs font-medium text-slate-700 mb-1">Badge Text</label>
              <input
                type="text"
                value={announcementBadge}
                onChange={(e) => setAnnouncementBadge(e.target.value)}
                placeholder="NEW, UPDATE, ANNOUNCEMENT"
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1">Banner Message</label>
              <input
                type="text"
                value={announcementMsg}
                onChange={(e) => setAnnouncementMsg(e.target.value)}
                placeholder="e.g. INKIT Solutions recognized as SAP Partner of the Year"
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Destination URL</label>
              <input
                type="text"
                value={announcementLink}
                onChange={(e) => setAnnouncementLink(e.target.value)}
                placeholder="/case-study/apac-utilities"
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Link CTA Text</label>
              <input
                type="text"
                value={announcementLinkText}
                onChange={(e) => setAnnouncementLinkText(e.target.value)}
                placeholder="Learn More"
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
          </div>
        </div>

        {/* Corporate Details */}
        <div className="bg-white rounded-lg border border-slate-200/80 p-4 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Building className="w-3.5 h-3.5 text-[#22A9A2]" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-800">Corporate Identity & Contact</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Legal Entity Name</label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Primary Inbound Email</label>
              <input
                type="email"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Direct Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Global Headquarters Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Clean Core Commitment</label>
            <input
              type="text"
              value={cleanCoreCommitment}
              onChange={(e) => setCleanCoreCommitment(e.target.value)}
              className="w-full px-2.5 py-1 text-xs border border-slate-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#22A9A2] text-slate-900 bg-white"
            />
          </div>
        </div>

        {/* Action button */}
        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 h-8 px-4 rounded-md text-xs font-medium text-white bg-[#22A9A2] hover:bg-[#1b8c86] transition-colors shadow-2xs disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Saving…' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
