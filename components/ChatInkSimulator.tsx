'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Send, 
  CheckCheck, 
  Sparkles, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface ChatMessage {
  id: number;
  sender: 'system' | 'candidate';
  text: string;
  time: string;
}

export function ChatInkSimulator() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'system',
      text: 'Hi Sarah! INK IT Solutions has shortlisted your profile for the Senior Cloud Architect role. Reply 1 for Thursday 2:00 PM, or 2 for Friday 10:00 AM AEST.',
      time: '10:42 AM'
    },
    {
      id: 2,
      sender: 'candidate',
      text: '1 works great for me, thanks!',
      time: '10:43 AM'
    },
    {
      id: 3,
      sender: 'system',
      text: 'Confirmed! Your interview is booked for Thursday at 2:00 PM AEST. A calendar invite has been sent. Good luck!',
      time: '10:43 AM'
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [atsStatus, setAtsStatus] = useState('Interview Scheduled (Auto-Synced via BTP)');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const newMsg: ChatMessage = {
      id: Date.now(),
      sender: 'candidate',
      text: inputVal.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputVal('');

    // Automated BTP Response
    setTimeout(() => {
      const replyMsg: ChatMessage = {
        id: Date.now() + 1,
        sender: 'system',
        text: 'Thanks for your reply! Our talent team has received your message and updated your application record in SAP SuccessFactors.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, replyMsg]);
      setAtsStatus('Candidate Response Logged in SuccessFactors ATS');
    }, 900);
  };

  return (
    <div className="relative rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 lg:p-10 shadow-[0_15px_45px_-10px_rgba(0,0,0,0.05)] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Explanation Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a397]/10 border border-[#00a397]/20 text-[#00a397] text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Proprietary Innovation · SAP Store Certified</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            ChatINK: Bi-Directional Candidate Engagement Engine
          </h3>

          <p className="text-sm text-slate-600 leading-relaxed">
            Eliminate candidate drop-off and interview ghosting. ChatINK integrates bi-directionally with <strong className="text-slate-900">SAP SuccessFactors</strong> via <strong className="text-[#00a397]">SAP BTP</strong>, delivering instantaneous 2-way SMS and conversational prompts right to candidates’ mobile phones.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#f8f9fa] border border-black/[0.06]">
              <span className="text-2xl font-bold font-mono text-[#00a397] block">1 in 3</span>
              <span className="text-xs text-slate-600 mt-0.5 block font-medium">Check SMS Within 60 Seconds</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#f8f9fa] border border-black/[0.06]">
              <span className="text-2xl font-bold font-mono text-emerald-600 block">45%</span>
              <span className="text-xs text-slate-600 mt-0.5 block font-medium">Fewer Interview No-Shows</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/products/chatink"
              className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#00a397] hover:bg-[#0d9488] text-white text-xs font-bold tracking-wide transition-all shadow-sm"
            >
              <span>Explore ChatINK Technical Specs</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="https://store.sap.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-black/[0.04] hover:bg-black/[0.08] text-slate-700 text-xs font-semibold transition-all"
            >
              <span>View on SAP Store</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>
        </div>

        {/* Right Phone Mockup Simulation */}
        <div className="lg:col-span-6 flex flex-col items-center">
          {/* Live ATS Sync Badge above Phone */}
          <div className="w-full max-w-sm mb-3 px-3.5 py-2.5 rounded-xl bg-[#f0f7f5] border border-[#00a397]/20 flex items-center justify-between text-[11px] font-mono shadow-xs">
            <span className="text-slate-700 font-semibold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              SAP SuccessFactors ATS
            </span>
            <span className="text-[#00a397] font-bold truncate max-w-[170px] text-right">
              {atsStatus}
            </span>
          </div>

          {/* Device Mockup */}
          <div className="w-full max-w-sm rounded-[36px] bg-white border-8 border-slate-200 shadow-xl p-4 space-y-4">
            {/* Top Phone Speaker Notch */}
            <div className="w-24 h-4 bg-slate-200 rounded-full mx-auto" />

            {/* Conversation Header */}
            <div className="flex items-center justify-between pb-3 border-b border-black/[0.06]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#00a397] to-[#1976d2] flex items-center justify-center text-white font-bold text-xs shadow-xs">
                  INK
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Ink IT Careers</h4>
                  <span className="text-[10px] text-emerald-600 font-semibold">Verified SAP BTP Gateway</span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-slate-400 font-semibold">SMS</span>
            </div>

            {/* Messages Body */}
            <div className="space-y-3 min-h-[220px] max-h-[260px] overflow-y-auto pr-1 text-xs">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'candidate' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl ${
                      m.sender === 'candidate'
                        ? 'bg-[#00a397] text-white rounded-br-none shadow-xs'
                        : 'bg-[#f5f4f0] text-slate-800 rounded-bl-none'
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-[9px] text-slate-400 font-mono">
                    <span>{m.time}</span>
                    {m.sender === 'candidate' && <CheckCheck className="w-3 h-3 text-[#00a397]" />}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Reply Input */}
            <form onSubmit={handleSend} className="flex items-center gap-2 pt-2 border-t border-black/[0.06]">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Test reply: 'Sounds great!'..."
                className="w-full px-3 py-2 rounded-xl bg-[#f8f9fa] border border-black/10 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-[#00a397]"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-[#00a397] hover:bg-[#0d9488] text-white transition-colors shadow-xs"
                aria-label="Send test SMS reply"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
