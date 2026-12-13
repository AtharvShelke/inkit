'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ProductItem } from '@/data/products';
import type { ProductStageConfig } from '@/data/product-stage';

interface ProductInteractiveFlowProps {
  product: ProductItem;
  stage: ProductStageConfig;
  proofContent: React.ReactNode;
}

/**
 * Interactive client coordinator for Sections 3 (Run a task), 4 (Fit your SAP),
 * and 6 (Start pre-filled enquiry), keeping Section 5 (Proof) as server-rendered HTML/SVG.
 */
export function ProductInteractiveFlow({
  product,
  stage,
  proofContent,
}: ProductInteractiveFlowProps) {
  const [selectedTaskId, setSelectedTaskId] = useState(stage.tasks[0]?.id ?? '');
  const [hoveredStepIdx, setHoveredStepIdx] = useState<number>(-1);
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

  const conversionSummary = product.sapStoreCertified
    ? 'Listed on the official SAP Store and SAP Partner Finder for SAP SuccessFactors. Tell us what you want to solve in your recruitment landscape.'
    : 'Deployable on SAP BTP Integration Suite for SAP S/4HANA Cloud, On-Premise, and ECC 6.0. Tell us what you want to verify in your ERP landscape.';

  return (
    <>
      {/* 3. RUN A TASK: task choices (4 cols) | signal travels through the layers (8 cols) */}
      {stage.tasks.length > 0 && activeTask && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-[140px] lg:pt-[180px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* 4 cols: Task choices */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-2">
                <h2
                  className="font-display font-bold tracking-[-0.02em] text-[#F4F7FA]"
                  style={{ fontSize: 'var(--product-type-section)' }}
                >
                  Run a task
                </h2>
                <p className="font-mono text-[var(--product-type-caption)] text-[#8797AA]">
                  Illustrative walkthrough
                </p>
              </div>

              <div className="space-y-3" role="group" aria-label="Sample product tasks">
                {stage.tasks.map((task) => {
                  const selected = task.id === activeTask.id;
                  return (
                    <button
                      key={task.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedTaskId(task.id);
                        setHoveredStepIdx(-1);
                      }}
                      className={`w-full text-left px-4 py-4 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2] ${
                        selected
                          ? 'bg-[#0B1928] text-[#F4F7FA] border border-[#22A9A2]'
                          : 'bg-[#081426] text-[#8797AA] border border-[var(--border-subtle)] hover:text-[#F4F7FA]'
                      }`}
                    >
                      <span className="block text-[var(--product-type-body)] font-semibold">
                        {task.label}
                      </span>
                      <span className="mt-1 block text-[var(--product-type-caption)] text-[#8797AA]">
                        {task.promptSummary}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 8 cols: Signal path + plain step sentences + interface result */}
            <div className="lg:col-span-8 space-y-8">
              <div className="sr-only" aria-live="polite">
                Selected walkthrough: {activeTask.label}. Result: {activeTask.interfaceResultTitle}.
              </div>

              <svg
                viewBox="0 0 760 220"
                className="hidden sm:block w-full h-auto bg-[#081426]"
                role="img"
                aria-label={`${activeTask.label} signal path`}
              >
                {/* Active teal signal line */}
                <line
                  x1="90"
                  y1="110"
                  x2="670"
                  y2="110"
                  stroke="#22A9A2"
                  strokeWidth="2"
                />
                {activeTask.steps.map((step, i) => {
                  const cx = 130 + i * 250;
                  const isStepHighlighted = hoveredStepIdx === i;
                  return (
                    <g
                      key={`${activeTask.id}-${step.layerId}`}
                      onMouseEnter={() => setHoveredStepIdx(i)}
                      onMouseLeave={() => setHoveredStepIdx(-1)}
                    >
                      <rect
                        x={cx - 96}
                        y="64"
                        width="192"
                        height="92"
                        fill={isStepHighlighted ? '#0B1928' : '#050B17'}
                        stroke={isStepHighlighted ? '#65DCD0' : '#22A9A2'}
                        strokeWidth={isStepHighlighted ? '1.8' : '1.2'}
                      />
                      <line
                        x1={cx - 96}
                        y1="64"
                        x2={cx + 96}
                        y2="64"
                        stroke="#65DCD0"
                        strokeWidth="1"
                      />
                      <text
                        x={cx}
                        y="115"
                        textAnchor="middle"
                        fill="#F4F7FA"
                        fontSize="14"
                        fontWeight="600"
                        fontFamily="var(--font-display), sans-serif"
                      >
                        {step.layerLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Mobile (>= 12px) readable signal nodes */}
              <div className="sm:hidden bg-[#081426] p-4 space-y-3" aria-hidden="true">
                {activeTask.steps.map((step, i) => (
                  <div key={`${activeTask.id}-mob-${step.layerId}`} className="space-y-3">
                    <div className="border border-[#22A9A2] bg-[#050B17] px-4 py-3 text-center font-display text-sm font-semibold text-[#F4F7FA]">
                      {step.layerLabel}
                    </div>
                    {i < activeTask.steps.length - 1 && (
                      <div className="mx-auto h-4 w-px bg-[#22A9A2]" />
                    )}
                  </div>
                ))}
              </div>

              {/* Plain sentence at each step */}
              <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[var(--border-subtle)] pt-6">
                {activeTask.steps.map((step, i) => {
                  const isStepHighlighted = hoveredStepIdx === i;
                  return (
                    <li
                      key={`${activeTask.id}-desc-${step.layerId}`}
                      className={`space-y-2 transition-colors ${
                        isStepHighlighted ? 'text-[#65DCD0]' : ''
                      }`}
                      onMouseEnter={() => setHoveredStepIdx(i)}
                      onMouseLeave={() => setHoveredStepIdx(-1)}
                    >
                      <p className="font-mono text-[var(--product-type-caption)] text-[#22A9A2]">
                        {step.layerLabel}
                      </p>
                      <p className="max-w-[65ch] text-[var(--product-type-data)] leading-relaxed text-[#F4F7FA]">
                        {step.description}
                      </p>
                    </li>
                  );
                })}
              </ol>

              {/* Interface result */}
              <div className="border-t border-[#22A9A2] bg-[#081426] p-6 space-y-2">
                <p className="font-mono text-[var(--product-type-data)] font-semibold text-[#65DCD0]">
                  {activeTask.interfaceResultTitle}
                </p>
                {activeTask.interfaceResultLines.map((line) => (
                  <p
                    key={line}
                    className="max-w-[65ch] text-[var(--product-type-data)] text-[#8797AA]"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. FIT YOUR SAP: deployment choices redraw the connections */}
      {stage.deploymentOptions.length > 0 && activeDeployment && (
        <section className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-[140px] lg:pt-[180px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-6">
              <h2
                className="font-display font-bold tracking-[-0.02em] text-[#F4F7FA]"
                style={{ fontSize: 'var(--product-type-section)' }}
              >
                Fit your SAP landscape
              </h2>
              <p className="max-w-[65ch] text-[var(--product-type-body)] leading-relaxed text-[#8797AA]">
                {activeDeployment.notes}
              </p>

              {stage.supportsDeploymentToggle ? (
                <div
                  className="space-y-2.5"
                  role="group"
                  aria-label="Verified SAP deployment options"
                >
                  {stage.deploymentOptions.map((opt) => {
                    const selected = opt.id === activeDeployment.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedDeployId(opt.id)}
                        className={`w-full text-left px-4 py-3 text-[var(--product-type-data)] font-mono cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22A9A2] ${
                          selected
                            ? 'bg-[#0B1928] text-[#F4F7FA] border border-[#22A9A2]'
                            : 'bg-[#081426] text-[#8797AA] border border-[var(--border-subtle)] hover:text-[#F4F7FA]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="font-mono text-[var(--product-type-data)] text-[#65DCD0]">
                  {activeDeployment.label}
                </p>
              )}
            </div>

            <div className="lg:col-span-8 bg-[#081426] p-6 sm:p-10">
              <div className="sr-only" aria-live="polite">
                Landscape configuration: {activeDeployment.targetSystem} via{' '}
                {activeDeployment.integrationLayer}.
              </div>

              <svg
                viewBox="0 0 720 260"
                className="hidden sm:block w-full h-auto"
                role="img"
                aria-label={`${product.name} landscape connection diagram for ${activeDeployment.targetSystem}`}
              >
                <line
                  x1="216"
                  y1="130"
                  x2="264"
                  y2="130"
                  stroke="#65DCD0"
                  strokeWidth="2"
                />
                <line
                  x1="456"
                  y1="130"
                  x2="504"
                  y2="130"
                  stroke="#22A9A2"
                  strokeWidth="1.5"
                />

                {/* Left: Target SAP System */}
                <rect
                  x="24"
                  y="74"
                  width="192"
                  height="112"
                  fill="#050B17"
                  stroke="#22A9A2"
                  strokeWidth="1.2"
                />
                <foreignObject x="36" y="92" width="168" height="80">
                  <div
                    style={{
                      color: '#F4F7FA',
                      fontSize: '13px',
                      lineHeight: '1.45',
                      fontFamily: 'var(--font-mono), monospace',
                    }}
                  >
                    {activeDeployment.targetSystem}
                  </div>
                </foreignObject>

                {/* Center: Integration Layer */}
                <rect
                  x="264"
                  y="62"
                  width="192"
                  height="136"
                  fill="#0B1928"
                  stroke="#22A9A2"
                  strokeWidth="1.2"
                />
                <line
                  x1="264"
                  y1="62"
                  x2="456"
                  y2="62"
                  stroke="#65DCD0"
                  strokeWidth="1"
                />
                <foreignObject x="278" y="84" width="164" height="96">
                  <div
                    style={{
                      color: '#F4F7FA',
                      fontSize: '13px',
                      lineHeight: '1.45',
                      fontFamily: 'var(--font-sans), sans-serif',
                    }}
                  >
                    {activeDeployment.integrationLayer}
                  </div>
                </foreignObject>

                {/* Right: Ledger or Carrier Layer */}
                <rect
                  x="504"
                  y="74"
                  width="192"
                  height="112"
                  fill="#050B17"
                  stroke="rgba(148, 190, 205, 0.24)"
                  strokeWidth="1"
                />
                <foreignObject x="516" y="92" width="168" height="80">
                  <div
                    style={{
                      color: '#65DCD0',
                      fontSize: '13px',
                      lineHeight: '1.45',
                      fontFamily: 'var(--font-mono), monospace',
                    }}
                  >
                    {activeDeployment.ledgerOrPlatform}
                  </div>
                </foreignObject>
              </svg>

              {/* Mobile (>= 12px) readable landscape connection nodes */}
              <div className="sm:hidden space-y-3" aria-hidden="true">
                <div className="border border-[#22A9A2] bg-[#050B17] p-4 font-mono text-xs text-[#F4F7FA]">
                  {activeDeployment.targetSystem}
                </div>
                <div className="mx-auto h-4 w-px bg-[#22A9A2]" />
                <div className="border border-[#22A9A2] bg-[#0B1928] p-4 font-sans text-xs text-[#F4F7FA]">
                  {activeDeployment.integrationLayer}
                </div>
                <div className="mx-auto h-4 w-px bg-[#22A9A2]" />
                <div className="border border-[var(--border-subtle)] bg-[#050B17] p-4 font-mono text-xs text-[#65DCD0]">
                  {activeDeployment.ledgerOrPlatform}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. PROOF (Server-rendered HTML/SVG splits + Swiss hairline specs table) */}
      {proofContent}

      {/* 6. START: Short pre-filled enquiry + edge-to-edge oversized wordmark */}
      <section className="relative z-10 pt-[140px] lg:pt-[180px] pb-8">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pb-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-t border-[var(--border-subtle)] pt-12">
            <div className="lg:col-span-8 space-y-5">
              <p className="max-w-[65ch] text-[var(--product-type-body)] text-[#8797AA] leading-relaxed">
                {conversionSummary}
              </p>

              <div className="max-w-xl space-y-2">
                <label
                  htmlFor="product-solve-input"
                  className="block font-mono text-[var(--product-type-caption)] text-[#8797AA]"
                >
                  What would you like to solve with {product.name}?
                </label>
                <input
                  id="product-solve-input"
                  type="text"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  placeholder={activeTask?.label ?? `Discuss ${product.name}`}
                  className="w-full bg-[#081426] border border-[var(--border-subtle)] px-4 py-3 text-[var(--product-type-data)] text-[#F4F7FA] placeholder:text-[#8797AA] focus:border-[#22A9A2] focus:outline-none"
                />
              </div>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href={enquiryHref}
                className="inline-flex items-center justify-center bg-[#22A9A2] px-7 py-3.5 text-[var(--product-type-data)] font-semibold text-[#050B17] transition-colors hover:bg-[#1C8F89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F7FA]"
              >
                Request a demo
              </Link>
            </div>
          </div>
        </div>

        {/* Edge-to-edge oversized wordmark */}
        <div className="w-full overflow-hidden px-4 sm:px-8">
          <p
            aria-hidden="true"
            className="select-none text-center font-display font-extrabold leading-[0.82] tracking-[-0.045em] text-[#F4F7FA]/10"
            style={{ fontSize: 'clamp(4rem, 19vw, 18rem)' }}
          >
            {product.name}
          </p>
        </div>
      </section>
    </>
  );
}
