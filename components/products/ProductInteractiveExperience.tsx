'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  MessageSquare,
  Send,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import type { ProductItem } from '@/data/products';
import type { ProductStageConfig } from '@/data/product-stage';

interface ProductInteractiveExperienceProps {
  product: ProductItem;
  stage: ProductStageConfig;
}

const LAYER_ICONS = [Layers, Cpu, ShieldCheck];

export function ProductInteractiveExperience({
  product,
  stage,
}: ProductInteractiveExperienceProps) {
  const [selectedTaskId, setSelectedTaskId] = useState(stage.tasks[0]?.id ?? '');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [selectedDeployId, setSelectedDeployId] = useState(
    stage.deploymentOptions[0]?.id ?? ''
  );
  const [customGoal, setCustomGoal] = useState('');

  const activeTask =
    stage.tasks.find((t) => t.id === selectedTaskId) ?? stage.tasks[0];
  const activeDeployment =
    stage.deploymentOptions.find((d) => d.id === selectedDeployId) ??
    stage.deploymentOptions[0];

  const prefilledTask = customGoal.trim() || activeTask?.label || '';
  const enquiryHref = `/contact-us?mode=consultation&solution=${encodeURIComponent(
    product.name
  )}${prefilledTask ? `&task=${encodeURIComponent(prefilledTask)}` : ''}`;

  const isSapBlox = product.id === 'sapblox';

  return (
    <>
      {/* Interactive Task Walkthrough */}
      {stage.tasks.length > 0 && activeTask && (
        <section
          aria-labelledby="walkthrough-heading"
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#00857b] font-semibold">
                <Workflow className="w-3.5 h-3.5 text-[#22A9A2]" />
                <span>Interactive Architecture Walkthrough</span>
              </div>
              <h2
                id="walkthrough-heading"
                className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
              >
                See How {product.name} Executes in Your SAP Landscape
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Select a workflow below to trace how events move between SAP, SAP BTP, and{' '}
                {isSapBlox ? 'the consensus ledger' : 'candidate messaging channels'}.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 font-mono text-xs text-slate-600">
              Illustrative walkthrough
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 4 cols: Task selector + custom goal */}
            <div className="lg:col-span-4 space-y-4">
              <div className="space-y-2.5" role="group" aria-label="Sample product tasks">
                {stage.tasks.map((task) => {
                  const selected = task.id === activeTask.id;
                  return (
                    <button
                      key={task.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedTaskId(task.id);
                        setActiveStepIndex(0);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2] ${
                        selected
                          ? 'bg-[#22A9A2]/10 border-[#22A9A2] text-slate-900 shadow-xs'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold leading-snug">
                          {task.label}
                        </span>
                        <span
                          className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                            selected ? 'bg-[#22A9A2]' : 'bg-slate-300'
                          }`}
                        />
                      </div>
                      <span className="mt-1.5 block text-xs text-slate-500 leading-relaxed">
                        {task.promptSummary}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2.5">
                <label
                  htmlFor="product-custom-goal"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-500"
                >
                  Or specify your SAP workflow
                </label>
                <input
                  id="product-custom-goal"
                  type="text"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder={
                    isSapBlox
                      ? 'e.g. Vendor master validation in S/4HANA'
                      : 'e.g. Automated interview SMS in SuccessFactors'
                  }
                  className="w-full rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#22A9A2] focus:outline-none"
                />
              </div>
            </div>

            {/* Right 8 cols: Signal Flow & Outcome Panel (no nested cards) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="sr-only" aria-live="polite">
                Selected walkthrough: {activeTask.label}. Result: {activeTask.interfaceResultTitle}.
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div>
                  <div className="text-xs font-mono text-[#00857b] font-semibold">ACTIVE SCENARIO</div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5">
                    {activeTask.label}
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-500">
                  {activeTask.steps.length} execution stages
                </span>
              </div>

              {/* 3-Stage Flow */}
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeTask.steps.map((step, i) => {
                  const isFocused = activeStepIndex === i;
                  const StepIcon = LAYER_ICONS[i % LAYER_ICONS.length];
                  return (
                    <li key={`${activeTask.id}-${step.layerId}`}>
                      <button
                        type="button"
                        onClick={() => setActiveStepIndex(i)}
                        onMouseEnter={() => setActiveStepIndex(i)}
                        className={`w-full h-full text-left p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                          isFocused
                            ? 'bg-white border-[#22A9A2] shadow-md'
                            : 'bg-white/70 border-slate-200 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00857b] font-semibold">
                              <StepIcon className="w-3.5 h-3.5 text-[#22A9A2]" />
                              <span>0{i + 1}</span>
                            </span>
                            <span className="text-xs font-mono text-slate-500">
                              {step.layerLabel}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {step.description}
                          </p>
                        </div>

                        <div className="h-0.5 w-full bg-slate-200 overflow-hidden rounded-full">
                          <div
                            className={`h-full transition-all duration-300 ${
                              isFocused ? 'w-full bg-[#22A9A2]' : 'w-1/3 bg-slate-300'
                            }`}
                          />
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* Verified Outcome Summary */}
              <div className="border-y border-slate-200 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#00857b] font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-[#22A9A2]" />
                    <span>{activeTask.interfaceResultTitle}</span>
                  </div>
                  <ul className="space-y-1">
                    {activeTask.interfaceResultLines.map((line) => (
                      <li key={line} className="text-xs sm:text-sm text-slate-600">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={enquiryHref}
                  className="shrink-0 inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full bg-[#22A9A2] hover:bg-[#1C8F89] text-white text-xs font-semibold shadow-xs transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Discuss This Workflow</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Landscape Compatibility / Fit Your SAP */}
      {activeDeployment && (
        <section
          aria-labelledby="deployment-heading"
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#00857b] font-semibold">
                {isSapBlox ? (
                  <Lock className="w-3.5 h-3.5 text-[#22A9A2]" />
                ) : (
                  <MessageSquare className="w-3.5 h-3.5 text-[#22A9A2]" />
                )}
                <span>SAP Landscape Compatibility</span>
              </div>
              <h2
                id="deployment-heading"
                className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
              >
                Fit {product.name} Into Your Existing SAP Environment
              </h2>
            </div>

            {stage.supportsDeploymentToggle && stage.deploymentOptions.length > 1 && (
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="SAP deployment target"
              >
                {stage.deploymentOptions.map((option) => {
                  const selected = option.id === activeDeployment.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedDeployId(option.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2] ${
                        selected
                          ? 'bg-[#22A9A2] text-white'
                          : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-slate-500">TARGET SYSTEM</div>
                <div className="text-sm sm:text-base font-semibold text-slate-900">
                  {activeDeployment.targetSystem}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#00857b] font-semibold">SAP BTP INTEGRATION LAYER</div>
                <div className="text-sm sm:text-base font-semibold text-slate-900">
                  {activeDeployment.integrationLayer}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-slate-500">
                  {isSapBlox ? 'SUPPORTED LEDGERS' : 'DELIVERY NETWORK'}
                </div>
                <div className="text-sm sm:text-base font-semibold text-slate-900">
                  {activeDeployment.ledgerOrPlatform}
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                {activeDeployment.notes}
              </p>
              <Link
                href={`/docs/${product.id}`}
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#00857b] hover:text-[#006e65] transition-colors"
              >
                <span>Read Architecture Docs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
