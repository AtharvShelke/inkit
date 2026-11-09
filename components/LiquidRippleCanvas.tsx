'use client';

import React, { useRef, useEffect } from 'react';
import { getReducedMotion } from '@/lib/motion';

interface LiquidRippleCanvasProps {
  color?: string;
  className?: string;
}

export function LiquidRippleCanvas({ color = '#00a397', className = '' }: LiquidRippleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0, vx: 0, vy: 0, active: false });

  useEffect(() => {
    if (getReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let t = 0;
    let idleCounter = 0;

    const render = () => {
      // Damped pointer follow
      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.12;
      p.y += (p.targetY - p.y) * 0.12;

      ctx.clearRect(0, 0, width, height);

      if (p.active || Math.abs(p.vx) > 0.05 || Math.abs(p.vy) > 0.05) {
        t += 0.04;
        idleCounter = 0;

        // Render organic liquid distortion ripples
        const radius = Math.min(width, height) * 0.45;
        const grad = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, radius);
        grad.addColorStop(0, `${color}25`);
        grad.addColorStop(0.4, `${color}12`);
        grad.addColorStop(1, `${color}00`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        // Morphing liquid contour using sine harmonics
        const points = 32;
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const wave = Math.sin(angle * 4 + t) * 12 + Math.cos(angle * 2 - t * 1.5) * 8;
          const r = radius + wave;
          const x = p.x + Math.cos(angle) * r;
          const y = p.y + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();

        // Wave refraction rings
        ctx.strokeStyle = `${color}20`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2;
          const wave = Math.sin(angle * 5 - t * 2) * 8;
          const r = (radius * 0.6) + wave;
          const x = p.x + Math.cos(angle) * r;
          const y = p.y + Math.sin(angle) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Decay velocity
        p.vx *= 0.92;
        p.vy *= 0.92;
      } else {
        idleCounter++;
      }

      // Keep running if active or animating, or sleep when idle
      if (idleCounter < 120) {
        animRef.current = requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointerRef.current.vx = x - pointerRef.current.targetX;
      pointerRef.current.vy = y - pointerRef.current.targetY;
      pointerRef.current.targetX = x;
      pointerRef.current.targetY = y;
      pointerRef.current.active = true;

      if (idleCounter >= 120) {
        idleCounter = 0;
        animRef.current = requestAnimationFrame(render);
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('mousemove', handlePointerMove, { passive: true });
      parent.addEventListener('mouseleave', handlePointerLeave, { passive: true });
    }

    animRef.current = requestAnimationFrame(render);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      if (parent) {
        parent.removeEventListener('mousemove', handlePointerMove);
        parent.removeEventListener('mouseleave', handlePointerLeave);
      }
    };
  }, [color]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none w-full h-full ${className}`}
    />
  );
}

