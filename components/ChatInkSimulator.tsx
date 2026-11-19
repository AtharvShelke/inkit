'use client';

import React, { useState } from 'react';
import { 
  Send, 
  CheckCheck, 
  Sparkles, 
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { Eyebrow } from '@/components/brand';
import { InkButton } from '@/components/motion';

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
    <div className="relative rounded-3xl bg-[#0B1928]/90 border border-white/10 p-6 sm:p-10 lg:p-12 text-white shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)] select-none backdrop-blur-2xl overflow-hidden">
      {/* Top rim highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Explanation Column (No Nested Cards) */}
        <div className="lg:col-span-6 space-y-6">
          <Eyebrow variant="dark" icon={<Sparkles className="w-3.5 h-3.5 text-teal-300" />}>
            Proprietary innovation · SAP store certified
          </Eyebrow>

          <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight text-balance">
            ChatINK: 2-Way Enterprise Talent Messaging
          </h3>

          <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-[62ch]">
            Eliminate candidate drop-off and interview ghosting. ChatINK integrates bi-directionally with <strong className="text-white">SAP SuccessFactors</strong> via <strong className="text-teal-300">SAP BTP</strong>, delivering instantaneous 2-way SMS and conversational prompts right to candidates’ mobile phones.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <span className="text-2xl font-bold font-mono text-teal-300 block">1 in 3</span>
              <span className="text-xs sm:text-sm text-slate-300 mt-1 block">Respond Within 60 Seconds</span>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <span className="text-2xl font-bold font-mono text-teal-300 block">45%</span>
              <span className="text-xs sm:text-sm text-slate-300 mt-1 block">Fewer Interview No-Shows</span>
            </div>
          </div>

          <div className="pt-2">
            <InkButton
              href="/products/chatink"
              variant="outline"
              className="text-sm font-semibold tracking-wide border-white/20 text-white hover:bg-white/10"
            >
              <span>Explore ChatINK on SAP Store</span>
              <ArrowRight className="w-4 h-4" />
            </InkButton>
          </div>
        </div>

        {/* Right Interactive Simulator (No Nested Cards) */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-[#050B17] border border-white/15 overflow-hidden shadow-2xl flex flex-col h-[440px]">
            {/* Phone Screen Header */}
            <div className="px-5 py-3.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#22A9A2]/20 border border-[#22A9A2]/40 flex items-center justify-center text-[#22A9A2]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">INK IT Recruiting</span>
                  <span className="text-xs text-teal-400 block font-mono">BTP SMS Gateway</span>
                </div>
              </div>
              <span className="text-xs font-sans px-2 py-0.5 rounded-full bg-teal-500/10 text-teal-300 border border-teal-500/20">
                Live Simulated
              </span>
            </div>

            {/* Chat Messages Log */}
            <div role="log" aria-live="polite" aria-label="Simulated ChatINK conversation log" tabIndex={0} className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3 font-sans text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-teal-500/30">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'candidate' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl ${
                      m.sender === 'candidate'
                        ? 'bg-[#22A9A2] text-white shadow-[0_0_12px_rgba(34,169,162,0.3)] rounded-br-xs'
                        : 'bg-white/10 text-slate-100 rounded-bl-xs'
                    }`}
                  >
                    <p className="leading-relaxed">{m.text}</p>
                    <span className="text-xs text-teal-200 block text-right mt-1 font-medium">
                      {m.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* ATS Status Banner */}
            <div className="px-4 py-1.5 bg-white/[0.02] border-t border-white/5 text-xs font-mono text-teal-300 flex items-center gap-1.5">
              <CheckCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>{atsStatus}</span>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="p-3 bg-white/[0.04] border-t border-white/10 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type reply as candidate (e.g. Yes)..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-400 focus:outline-hidden focus:border-[#22A9A2]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="p-2 rounded-xl bg-[#22A9A2] text-white hover:bg-[#1b8c86] transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
