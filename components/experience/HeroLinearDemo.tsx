"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Pause, Play, Sparkles } from "lucide-react";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

type ItemStatus = "queued" | "running" | "done";

interface DemoTask {
  id: string;
  title: string;
  tag: string;
  accent: string;
  pillClass: string;
  command: string;
  steps: [string, string, string];
  resultLog: string;
  metric: string;
}

const DEMO_TASKS: DemoTask[] = [
  {
    id: "SF-H2R",
    title: "Slow 12–18 Mo HR Rollouts",
    tag: "HR Imprint",
    accent: "#38BDF8",
    pillClass: "text-sky-200 border-sky-300/20 bg-sky-400/[0.09]",
    command: "apply --fix hr-imprint · 14-Wk Go-Live",
    steps: [
      "Fit-to-standard H2R mapping",
      "Pre-configured SF Core & Payroll",
      "Embed SAP Joule AI & go live",
    ],
    resultLog: "Advantage: Live in 14 wks · Faster adoption",
    metric: "14 Wks",
  },
  {
    id: "CX-3X",
    title: "Siloed Sales & Slow Quotes",
    tag: "E3 CX",
    accent: "#22D3EE",
    pillClass: "text-cyan-200 border-cyan-300/20 bg-cyan-400/[0.09]",
    command: "apply --fix e3-cx-cloud · Unified CRM",
    steps: [
      "Unify lead capture & guided quoting",
      "Sync orders with SAP S/4HANA",
      "Enable omnichannel service desk",
    ],
    resultLog: "Advantage: +300% conversion · 5x resolution",
    metric: "5x",
  },
  {
    id: "FSM-AI",
    title: "Manual Field Dispatch & Cost",
    tag: "SAP FSM",
    accent: "#5EEAD4",
    pillClass: "text-teal-200 border-teal-300/20 bg-teal-400/[0.09]",
    command: "apply --fix standard-fsm · AI Dispatch",
    steps: [
      "AI skill-based technician dispatch",
      "Offline mobile field execution",
      "Sync parts, contracts & 360° sign-off",
    ],
    resultLog: "Advantage: -8% service cost · -25% recovery",
    metric: "-8%",
  },
  {
    id: "ORA-PTF",
    title: "Manual PUM & Payroll Checks",
    tag: "PTF + STP2",
    accent: "#34D399",
    pillClass: "text-emerald-200 border-emerald-300/20 bg-emerald-400/[0.09]",
    command: "apply --fix peoplesoft-ptf · ATO STP2",
    steps: [
      "Scan PUM image impact",
      "Run automated PTF SIT/UAT scripts",
      "Validate ATO STP2 & UniSuper SAFF",
    ],
    resultLog: "Advantage: Zero-drift STP2 & 7+ yr SLA",
    metric: "100%",
  },
];

const STEP_PERCENTS = [33, 66, 90, 100] as const;

function AppleStatusGlyph({
  status,
  reducedMotion,
}: {
  status: ItemStatus;
  reducedMotion: boolean;
}) {
  if (status === "done") {
    return (
      <motion.span
        initial={reducedMotion ? false : { scale: 0.72, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={MOTION_TOKENS.ease.appleSpring}
        className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-emerald-400/18 text-emerald-300 shadow-[0_0_10px_-2px_rgba(52,211,153,0.45)] ring-1 ring-emerald-300/40"
      >
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
          <motion.path
            d="M2.5 6.2L4.9 8.5L9.5 3.6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, ease: MOTION_TOKENS.ease.smooth }}
          />
        </svg>
      </motion.span>
    );
  }

  if (status === "running") {
    return (
      <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
        <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] -rotate-90">
          <circle
            cx="9"
            cy="9"
            r="6.5"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="9"
            cy="9"
            r="6.5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="40.84"
            initial={{ strokeDashoffset: 32 }}
            animate={
              reducedMotion
                ? { strokeDashoffset: 12 }
                : { strokeDashoffset: [34, 10], rotate: [0, 360] }
            }
            transition={{
              strokeDashoffset: { duration: 1.25, ease: MOTION_TOKENS.ease.smooth },
              rotate: { duration: 1.8, repeat: Infinity, ease: "linear" },
            }}
            style={{ transformOrigin: "9px 9px" }}
          />
        </svg>
        <span className="absolute h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
      </span>
    );
  }

  return (
    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">
      <span className="h-3 w-3 rounded-full border border-white/20 bg-white/[0.02]" />
    </span>
  );
}

export function HeroLinearDemo() {
  const reducedMotion = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);
  // 0..2 = active process step index, 3 = all steps done
  const [stepProgress, setStepProgress] = useState<0 | 1 | 2 | 3>(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const effectivelyPaused = reducedMotion || isHovered || isPaused;
  const isDone = reducedMotion || stepProgress === 3;
  const progressPercent = reducedMotion ? 100 : STEP_PERCENTS[stepProgress];

  useEffect(() => {
    if (effectivelyPaused) return;

    const t1 = window.setTimeout(() => setStepProgress(1), 650);
    const t2 = window.setTimeout(() => setStepProgress(2), 1300);
    const t3 = window.setTimeout(() => setStepProgress(3), 1950);
    const tNext = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % DEMO_TASKS.length);
      setStepProgress(0);
    }, 3350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tNext);
    };
  }, [activeIndex, effectivelyPaused]);

  const activeTask = DEMO_TASKS[activeIndex];

  const handleSelectRow = (idx: number) => {
    setActiveIndex(idx);
    setStepProgress(reducedMotion ? 3 : 0);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden rounded-[22px] border border-white/[0.13] bg-gradient-to-b from-[#0E1522]/85 via-[#090E18]/88 to-[#060910]/92 shadow-[0_28px_70px_-22px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_0_0_0.5px_rgba(255,255,255,0.05)] backdrop-blur-2xl saturate-[160%]"
      aria-label="Live interactive enterprise automation demo"
    >
      {/* Top Apple-style specular rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* Ambient radial light tuned to active task */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isDone ? 0.16 : 0.11 }}
        transition={{ duration: 0.6, ease: MOTION_TOKENS.ease.smooth }}
        className="pointer-events-none absolute -top-16 right-0 z-0 h-44 w-44 rounded-full blur-3xl"
        style={{ backgroundColor: activeTask.accent }}
      />

      {/* INK IT Fingerprint Brand Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-0.5 -0.5 46.5 44.5"
          fill="none"
          className="h-56 w-56 translate-x-10 translate-y-2 opacity-[0.075] [mask-image:radial-gradient(circle_at_center,black_34%,transparent_76%)]"
        >
          <g fill="#38BDF8">
            <path d="M23.87,0.25c0.47,0.17,0.94,0.32,1.38,0.57c0.66,0.38,1.17,0.89,1.53,1.56c0.04,0.08,0.07,0.16,0.12,0.27c-2.36-0.4-4.68-0.35-7.03,0.15c0.17-0.49,0.43-0.87,0.77-1.2c0.74-0.72,1.65-1.1,2.65-1.31c0.07-0.01,0.14-0.03,0.21-0.05C23.61,0.25,23.74,0.25,23.87,0.25z" />
            <path d="M8.15,28.47c-0.51-1.02-1.02-2.03-1.52-3.04c-0.22-0.44-0.23-0.44,0.1-0.78c1.15-1.2,2.22-2.47,3.17-3.83c0.7-1,1.27-2.07,1.86-3.13c0.58-1.04,1.26-2,2.06-2.87c1.67-1.82,3.7-3.07,6-3.92c1.01-0.37,2.04-0.65,3.12-0.71c0.43-0.02,0.84,0.04,1.23,0.23c0.44,0.22,0.71,0.8,0.63,1.36c-0.12,0.85-0.59,1.21-1.46,1.1c-0.92-0.11-1.83-0.22-2.75,0.02c-1.49,0.4-2.77,1.13-3.78,2.31c-0.03,0.04-0.06,0.07-0.09,0.11c-0.05,0.07-0.1,0.15-0.03,0.24c0.06,0.09,0.15,0.1,0.26,0.07c0.57-0.15,1.13-0.34,1.68-0.53c1.61-0.55,3.25-0.98,4.96-1.09c2.08-0.13,4.04,0.32,5.91,1.2c1.68,0.79,3.17,1.87,4.55,3.1c1.94,1.74,3.59,3.73,5.13,5.82c0.13,0.17,0.15,0.33,0.06,0.53c-0.5,1.11-0.99,2.21-1.49,3.32c-0.02,0.06-0.04,0.13-0.14,0.15c-0.17-0.43-0.32-0.87-0.51-1.29c-0.86-1.95-1.97-3.73-3.42-5.3c-2.41-2.61-5.36-4.13-8.91-4.5c-1.96-0.2-3.88-0.03-5.76,0.58c-1.52,0.49-2.84,1.33-4.06,2.35c-1.95,1.64-3.66,3.5-5.08,5.62c-0.55,0.83-1.07,1.67-1.52,2.56C8.31,28.26,8.28,28.38,8.15,28.47z" />
            <path d="M4.57,20.18c-0.23-0.87-0.46-1.72-0.69-2.56c-0.04-0.14,0-0.21,0.14-0.27c1.69-0.78,3.19-1.84,4.49-3.17c0.41-0.42,0.77-0.88,1.12-1.36c0.88-1.23,2.04-2.14,3.31-2.94c2.51-1.57,5.2-2.67,8.1-3.3c1.39-0.3,2.8-0.51,4.23-0.45c1.75,0.07,3.44,0.45,5.08,1.08c2.57,0.99,4.86,2.44,6.98,4.19c1.07,0.88,2.09,1.82,3.05,2.81c0.55,0.57,1.08,1.16,1.59,1.77c0.14,0.17,0.18,0.33,0.11,0.55c-0.27,0.91-0.53,1.83-0.79,2.74c-0.02,0.06,0,0.17-0.09,0.17c-0.08,0-0.09-0.09-0.13-0.15c-1.06-1.87-2.36-3.56-3.93-5.03c-2.26-2.11-4.88-3.58-7.8-4.53c-1.29-0.42-2.61-0.67-3.97-0.78c-2.68-0.21-5.25,0.27-7.75,1.22c-0.99,0.38-1.98,0.75-2.88,1.32c-0.72,0.45-1.35,1.02-1.8,1.75c-0.8,1.3-1.88,2.27-3.28,2.88c-0.78,0.34-1.42,0.87-2.08,1.38c-0.95,0.73-1.85,1.5-2.68,2.36C4.8,19.93,4.7,20.05,4.57,20.18z" />
            <path d="M34.73,33.23c-0.14-1.33-0.35-2.58-0.75-3.8c-0.52-1.59-1.29-3.04-2.41-4.29c-1.88-2.09-4.22-3.27-7-3.59c-2.92-0.33-5.48,0.5-7.73,2.36c-1.62,1.34-3.03,2.87-4.15,4.66c-0.78,1.24-1.36,2.56-1.82,3.94c-0.02,0.06-0.05,0.13-0.09,0.24c-0.22-0.46-0.41-0.87-0.61-1.28c-0.22-0.47-0.43-0.95-0.67-1.42c-0.14-0.28-0.15-0.51,0.01-0.8c0.7-1.29,1.51-2.5,2.46-3.62c1.32-1.55,2.84-2.88,4.5-4.06c1.37-0.97,2.84-1.75,4.46-2.21c2.78-0.8,5.46-0.51,8,0.87c2.68,1.46,4.64,3.65,6.11,6.28c0.59,1.05,1.07,2.14,1.45,3.28c0.06,0.18,0.06,0.32-0.04,0.49c-0.54,0.92-1.07,1.84-1.6,2.76C34.82,33.11,34.79,33.15,34.73,33.23z" />
            <path d="M42.34,14.68c-0.26-0.34-0.49-0.64-0.73-0.94c-2.04-2.58-4.49-4.66-7.4-6.2c-2.23-1.18-4.58-2-7.07-2.39C23.69,4.61,20.34,5,17.11,6.33c-2.31,0.95-4.38,2.28-6.23,3.94c-0.53,0.48-1.03,0.99-1.53,1.51c-0.16,0.16-0.34,0.25-0.56,0.29c-0.36,0.06-0.72,0.11-1.09,0.1c-0.44-0.01-0.56-0.18-0.39-0.59c0.16-0.39,0.43-0.7,0.7-1.01c1.63-1.79,3.6-3.14,5.68-4.33c2.44-1.39,5.04-2.38,7.81-2.85c0.77-0.13,1.54-0.2,2.32-0.23c2.58-0.11,5.08,0.32,7.51,1.17c2.19,0.77,4.21,1.85,6.13,3.14c1.81,1.22,3.44,2.64,4.97,4.18c0.34,0.34,0.48,0.67,0.33,1.16C42.59,13.38,42.49,14,42.34,14.68z" />
            <path d="M30.28,37.09c-0.03-1.1-0.05-2.19-0.08-3.29c-0.03-0.96-0.06-1.92-0.09-2.88c-0.06-1.9-0.71-3.55-2.13-4.86c-1.15-1.07-2.51-1.65-4.1-1.54c-1.5,0.11-2.88,0.62-4.15,1.42c-1.22,0.77-2.18,1.8-2.95,3.03c-0.83,1.34-1.78,2.59-2.7,3.87c-0.42,0.58-0.84,1.16-1.26,1.73c-0.23,0.31-0.25,0.3-0.45-0.01c-0.22-0.34-0.44-0.68-0.67-1.01c-0.09-0.13-0.1-0.26-0.03-0.4c1.23-2.37,2.58-4.65,4.36-6.66c1.33-1.51,2.91-2.64,4.86-3.21c0.79-0.23,1.59-0.35,2.41-0.4c1.36-0.07,2.66,0.13,3.91,0.65c1.44,0.59,2.54,1.61,3.44,2.86c1.28,1.78,2,3.77,2.29,5.93c0.11,0.85,0.14,1.71,0.14,2.57c0,0.21-0.07,0.38-0.21,0.54c-0.81,0.88-1.61,1.78-2.41,2.67c-0.04,0.04-0.05,0.1-0.13,0.07c-0.07-0.03-0.07-0.08-0.07-0.13C30.27,37.73,30.27,37.41,30.28,37.09C30.27,37.09,30.28,37.09,30.28,37.09z" />
            <path d="M26.78,40.8c-0.12-0.55-0.18-1.08-0.24-1.61c-0.13-1.12-0.16-2.25-0.14-3.38c0.01-0.45,0.04-0.9,0.07-1.35c0.15-2.3-1.92-3.18-3.36-2.66c-0.5,0.18-0.81,0.57-1.1,0.99c-0.52,0.77-0.9,1.62-1.3,2.46c-0.77,1.63-1.46,3.29-2.07,4.99c-0.09,0.25-0.14,0.26-0.35,0.09c-0.53-0.42-1.05-0.85-1.58-1.26c-0.12-0.09-0.16-0.19-0.13-0.35c0.56-2.39,1.51-4.59,3.14-6.46c0.83-0.96,1.75-1.82,2.9-2.4c1.28-0.64,2.55-0.57,3.78,0.13c1.19,0.68,2.09,1.62,2.58,2.92c0.21,0.57,0.32,1.16,0.36,1.76c0.09,1.38-0.02,2.74-0.3,4.09c-0.05,0.25-0.16,0.43-0.37,0.59C28.05,39.83,27.43,40.3,26.78,40.8z" />
            <path d="M23.04,42.83c-1.76,0.01-3.27-1.45-3.2-3.12c0.06-1.24,0.66-2.24,1.65-2.95c0.91-0.65,1.31-1.51,1.37-2.59c0.02-0.38,0.03-0.76,0.08-1.14c0.05-0.39,0.27-0.58,0.68-0.6c0.64-0.05,1.16,0.2,1.57,0.69c0.23,0.29,0.24,0.61,0.07,0.94c-0.1,0.19-0.21,0.37-0.32,0.56c-0.34,0.57-0.36,1.15-0.06,1.74c0.4,0.8,0.78,1.6,1.05,2.45c0.58,1.81-0.63,3.75-2.5,4.02C23.29,42.85,23.16,42.83,23.04,42.83z" />
            <path d="M26.49,10.59c0.81,0.01,1.42,0.27,2.02,0.54c1.66,0.75,3.17,1.75,4.68,2.75c1.71,1.15,3.33,2.41,4.86,3.79c0.79,0.71,1.56,1.43,2.28,2.2c0.01,0.01,0.02,0.03,0.03,0.03c0.54,0.33,0.49,0.75,0.26,1.28c-0.3,0.69-0.54,1.41-0.79,2.11c-0.02,0.04-0.03,0.09-0.05,0.13c-0.02,0.04-0.03,0.1-0.09,0.1c-0.06,0.01-0.07-0.06-0.09-0.09c-0.14-0.26-0.28-0.52-0.42-0.77c-0.76-1.4-1.74-2.63-2.81-3.8c-1.28-1.4-2.7-2.65-4.24-3.75c-1.38-0.99-2.91-1.56-4.62-1.68c-0.6-0.04-1.16-0.22-1.56-0.71c-0.37-0.45-0.46-0.97-0.3-1.52C25.79,10.77,26.08,10.59,26.49,10.59z" />
            <path d="M21.11,26.51c0.76,0,1.56,0.84,1.53,1.52c-0.01,0.32-0.21,0.52-0.47,0.67c-0.31,0.18-0.66,0.28-0.98,0.43c-1.12,0.51-1.9,1.34-2.36,2.47c-0.56,1.36-1.37,2.56-2.26,3.71c-0.49,0.63-1.01,1.22-1.52,1.83c-0.13,0.16-0.25,0.14-0.35,0.02c-0.37-0.4-0.76-0.79-1.16-1.16c-0.11-0.1-0.11-0.21-0.03-0.34c1.53-2.57,3.09-5.13,5.07-7.39c0.55-0.63,1.15-1.21,1.92-1.58C20.7,26.58,20.94,26.52,21.11,26.51z" />
            <path d="M11.33,6.2c-0.86,0.69-1.74,1.35-2.58,2.07C7.99,8.94,7.21,9.6,6.54,10.36c-0.49,0.55-0.6,1.21-0.48,1.91c0.06,0.31,0.13,0.62,0.19,0.93c0.19,1.03-0.14,1.8-1.03,2.35c-0.46,0.29-0.96,0.44-1.49,0.56c-0.15,0.04-0.19-0.04-0.23-0.16c-0.25-0.87-0.19-1.74,0.03-2.61C3.98,11.57,4.77,9.96,6,8.58c0.66-0.74,1.41-1.37,2.24-1.91c0.25-0.17,0.55-0.2,0.84-0.23c0.73-0.1,1.46-0.19,2.19-0.29C11.3,6.17,11.31,6.19,11.33,6.2z" />
            <path d="M6.06,24.09c-0.26-0.8-0.52-1.58-0.77-2.36c-0.08-0.24,0.01-0.46,0.18-0.63c0.97-1.03,1.89-2.1,2.9-3.09c0.24-0.24,0.48-0.48,0.77-0.67c0.43-0.28,0.75-0.19,0.93,0.3c0.29,0.83,0.09,1.79-0.9,2.33c-1.57,0.87-2.5,2.2-2.99,3.89C6.16,23.93,6.15,24.01,6.06,24.09z" />
            <path d="M24.87,25.64c1.02,0,1.83,0.26,2.52,0.83c0.66,0.55,0.75,1.56,0.2,2.23c-0.18,0.23-0.48,0.26-0.77,0.08c-0.39-0.25-0.79-0.48-1.24-0.59c-0.37-0.09-0.75-0.12-1.13-0.07c-0.24,0.03-0.49,0.02-0.74-0.03c-0.41-0.09-0.64-0.39-0.65-0.95c-0.01-0.74,0.28-1.19,1.01-1.39C24.36,25.66,24.67,25.63,24.87,25.64z" />
            <path d="M43.13,10.92c-0.15-0.21-0.29-0.43-0.44-0.64c-0.82-1.18-1.89-2.06-3.12-2.78c-0.27-0.16-0.53-0.31-0.8-0.47c-0.08-0.05-0.19-0.09-0.14-0.21c0.05-0.12,0.15-0.08,0.25-0.07c1.1,0.17,2.19,0.38,3.3,0.45c0.35,0.02,0.7,0.03,1.05,0.04c0.19,0,0.28,0.08,0.31,0.28c0.17,1.09,0.1,2.16-0.28,3.21C43.24,10.8,43.21,10.87,43.13,10.92z" />
            <path d="M6.37,6.99c-1.75,1.21-2.89,2.8-3.66,4.76c-0.07-0.38-0.13-0.69-0.19-1c-0.06-0.32-0.12-0.64-0.16-0.96C2.28,9.13,2.2,8.47,2.12,7.81C2.1,7.67,2.17,7.58,2.29,7.53C3.06,7.18,3.85,6.97,4.7,6.91C5.24,6.87,5.77,6.91,6.37,6.99z" />
            <path d="M11.28,6.15c0.04-0.04,0.1-0.05,0.12-0.02c0.02,0.03-0.04,0.05-0.07,0.07C11.31,6.19,11.3,6.17,11.28,6.15z" />
          </g>
        </svg>
      </div>

      {/* Apple-style Window Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {!effectivelyPaused && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${
                effectivelyPaused ? "bg-amber-300/85" : "bg-emerald-400"
              }`}
            />
          </span>
          <span className="text-[11px] font-medium tracking-[0.02em] text-white/90">
            INK.OS
          </span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.05] px-2 py-0.5 text-[9.5px] font-medium tracking-[0.04em] text-[#A4BCD8]">
            {effectivelyPaused ? "Paused" : "Live"}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
         
          <motion.button
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.9 }}
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? "Resume live demo" : "Pause live demo"}
            data-cursor="CLICK"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04] text-[#A4BCD8] transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            {isPaused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
          </motion.button>
        </div>
      </div>

      {/* Spotlight-style Command Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2.5 border-b border-white/[0.06] bg-white/[0.025] px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-300" />
          <AnimatePresence mode="wait">
            <motion.span
              key={activeTask.id}
              initial={reducedMotion ? false : { opacity: 0, y: 5, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -5, filter: "blur(3px)" }}
              transition={{ duration: 0.26, ease: MOTION_TOKENS.ease.smooth }}
              className="truncate font-mono text-[10.5px] tracking-[-0.01em] text-[#E3EDF9]"
            >
              {activeTask.command}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.span
          layout
          transition={MOTION_TOKENS.ease.appleSpring}
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[9.5px] font-medium tracking-[0.02em] transition-colors duration-300 ${
            isDone
              ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/25"
              : "bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/25"
          }`}
        >
          {isDone ? "Resolved" : "Applying Fix"}
        </motion.span>
      </div>

      {/* Expandable Apple-style Process List */}
      <div className="relative z-10 space-y-1 p-2.5">
        {DEMO_TASKS.map((task, idx) => {
          const isActive = idx === activeIndex;
          const status: ItemStatus = isActive
            ? isDone
              ? "done"
              : "running"
            : idx < activeIndex
              ? "done"
              : "queued";

          return (
            <div key={task.id} className="relative rounded-xl">
              {isActive && (
                <motion.div
                  layoutId="apple-demo-active-pill"
                  transition={MOTION_TOKENS.ease.appleSpring}
                  className="pointer-events-none absolute inset-0 rounded-xl border border-white/[0.13] bg-gradient-to-b from-white/[0.085] to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_20px_-10px_rgba(0,0,0,0.6)]"
                />
              )}

              <motion.button
                type="button"
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                onClick={() => handleSelectRow(idx)}
                data-cursor="OPEN"
                className="relative z-10 flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <AppleStatusGlyph status={status} reducedMotion={reducedMotion} />
                  <span className="shrink-0 font-mono text-[9.5px] tabular-nums tracking-[0.04em] text-[#7E98B7]">
                    {task.id}
                  </span>
                  <span
                    className={`truncate text-[12.5px] tracking-[-0.015em] transition-colors duration-200 ${
                      isActive ? "font-medium text-white" : "font-normal text-[#C6D6E9]"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`hidden rounded-full border px-2 py-0.5 text-[9.5px] font-medium tracking-[0.01em] sm:inline-block ${task.pillClass}`}
                  >
                    {task.tag}
                  </span>
                  <span className="w-9 text-right font-mono text-[10px] tabular-nums text-[#96B0CE]">
                    {status === "done" ? task.metric : "···"}
                  </span>
                </div>
              </motion.button>

              {/* Expanded Live Process Drawer for the Active Business Problem */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: MOTION_TOKENS.ease.smooth }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="space-y-1.5 px-3 pb-2.5 pt-0.5 pl-[38px]">
                      {task.steps.map((stepLabel, stepIdx) => {
                        const stepState: ItemStatus = isDone
                          ? "done"
                          : stepIdx < stepProgress
                            ? "done"
                            : stepIdx === stepProgress
                              ? "running"
                              : "queued";

                        return (
                          <div
                            key={stepLabel}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                                  stepState === "done"
                                    ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                                    : stepState === "running"
                                      ? "animate-pulse bg-sky-300 shadow-[0_0_6px_rgba(56,189,248,0.7)]"
                                      : "bg-white/20"
                                }`}
                              />
                              <span
                                className={`truncate tracking-[-0.01em] transition-colors duration-200 ${
                                  stepState === "queued"
                                    ? "text-[#7A94B3]"
                                    : stepState === "running"
                                      ? "font-medium text-white"
                                      : "text-[#C5D8EE]"
                                }`}
                              >
                                {stepLabel}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] ${
                                stepState === "done"
                                  ? "text-emerald-300/90"
                                  : stepState === "running"
                                    ? "text-sky-300"
                                    : "text-[#637C99]"
                              }`}
                            >
                              {stepState === "done"
                                ? "Done"
                                : stepState === "running"
                                  ? "Active"
                                  : "Next"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Frosted Telemetry Footer */}
      <div className="relative z-10 border-t border-white/[0.07] bg-black/25 px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${activeTask.id}-${isDone ? "done" : stepProgress}`}
              initial={reducedMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
              className={`truncate text-[11px] tracking-[-0.01em] ${
                isDone ? "font-medium text-emerald-200" : "text-[#A8C0DC]"
              }`}
            >
              {isDone
                ? activeTask.resultLog
                : `Step ${stepProgress + 1}/3 · ${activeTask.steps[stepProgress]}`}
            </motion.p>
          </AnimatePresence>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#7590AF]">
            {activeIndex + 1}/{DEMO_TASKS.length} · {progressPercent}%
          </span>
        </div>

        {/* Continuous Apple-style progress bar */}
        <div className="mt-2 h-[2.5px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            key={activeTask.id}
            initial={reducedMotion ? false : { width: "0%" }}
            animate={{ width: `${progressPercent}%` }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              ease: MOTION_TOKENS.ease.smooth,
            }}
            className={`h-full rounded-full transition-colors duration-300 ${
              isDone
                ? "bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                : "bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.4)]"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
