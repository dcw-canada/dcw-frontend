"use client";

import { useEffect, useRef } from "react";

interface InteractiveAbstractBgProps {
  variant?: "dark" | "light";
  className?: string;
}

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  phase: number;
}

export default function InteractiveAbstractBg({
  variant = "light",
  className = "",
}: InteractiveAbstractBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let nodes: NodePoint[] = [];

    const pointer = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
      active: false,
      strength: 0,
    };

    const isDark = variant === "dark";
    const lineColor = isDark ? "255, 255, 255" : "0, 0, 0";

    const initNodes = () => {
      const area = Math.max(1, width * height);
      const count = Math.min(68, Math.max(28, Math.floor(area / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 48,
        vy: (Math.random() - 0.5) * 48,
        baseRadius: Math.random() * 2 + 1.5,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.max(1, rect.width);
      const nextHeight = Math.max(1, rect.height);
      const sizeChanged =
        Math.abs(nextWidth - width) > 2 || Math.abs(nextHeight - height) > 2;

      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0 || sizeChanged) {
        initNodes();
      }
      if (!pointer.active) {
        pointer.x = width * 0.5;
        pointer.y = height * 0.45;
        pointer.targetX = pointer.x;
        pointer.targetY = pointer.y;
      }
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const inside =
        x >= -140 && x <= width + 140 && y >= -140 && y <= height + 140;

      if (inside) {
        pointer.targetX = x;
        pointer.targetY = y;
        if (!pointer.active) {
          pointer.x = x;
          pointer.y = y;
          pointer.active = true;
        }
      } else {
        pointer.active = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleMouseMove = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const drawFlowingWaves = () => {
      const waveConfigs = [
        {
          yBase: 0.24,
          amp: 30,
          freq: 0.0032,
          speed: 0.85,
          alpha: isDark ? 0.2 : 0.25,
          width: 1.25,
        },
        {
          yBase: 0.52,
          amp: 38,
          freq: 0.0026,
          speed: -0.7,
          alpha: isDark ? 0.28 : 0.35,
          width: 1.4,
        },
        {
          yBase: 0.78,
          amp: 28,
          freq: 0.0036,
          speed: 0.6,
          alpha: isDark ? 0.2 : 0.25,
          width: 1.2,
        },
      ];

      const step = 22;
      for (const w of waveConfigs) {
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          let y =
            height * w.yBase +
            Math.sin(x * w.freq + elapsed * w.speed) * w.amp +
            Math.cos(x * w.freq * 0.6 - elapsed * w.speed * 0.7) *
              (w.amp * 0.45);

          if (pointer.strength > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            const influence = Math.max(0, 1 - dist / 260);
            const push = influence * influence * 52 * pointer.strength;
            y += (dy >= 0 ? 1 : -1) * push;
          }

          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = `rgba(${lineColor}, ${w.alpha})`;
        ctx.lineWidth = w.width;
        ctx.stroke();
      }
    };

    const drawFrame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const targetStrength = pointer.active ? 1 : 0;
      pointer.strength += (targetStrength - pointer.strength) * 0.08;
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;

      // Minimal monochrome flowing abstract waves
      drawFlowingWaves();

      // Subtle monochrome circle around cursor
      if (pointer.strength > 0.02) {
        const ringRadius = 42 + Math.sin(elapsed * 2.5) * 4;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, ringRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${lineColor}, ${(0.35 * pointer.strength).toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      const maxLinkDist = 185;
      const cursorInfluenceRadius = 220;

      // Drifting & cursor-reactive monochrome nodes + constellation lines
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        n.x += n.vx * dt;
        n.y += n.vy * dt;

        if (n.x < -16) n.x = width + 16;
        if (n.x > width + 16) n.x = -16;
        if (n.y < -16) n.y = height + 16;
        if (n.y > height + 16) n.y = -16;

        // Smooth physical cursor deflection
        if (pointer.strength > 0.02) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < cursorInfluenceRadius) {
            const force =
              (1 - dist / cursorInfluenceRadius) *
              145 *
              dt *
              pointer.strength;
            n.x += (dx / dist) * force;
            n.y += (dy / dist) * force;
          }
        }

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const lineAlpha = (1 - dist / maxLinkDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Subtle lines connecting nearby nodes to the cursor (monochrome)
        if (pointer.strength > 0.02) {
          const cdx = n.x - pointer.x;
          const cdy = n.y - pointer.y;
          const cDist = Math.hypot(cdx, cdy);
          if (cDist < cursorInfluenceRadius) {
            const cAlpha =
              (1 - cDist / cursorInfluenceRadius) * 0.35 * pointer.strength;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${cAlpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Draw minimal node dot
        const pulse = 1 + Math.sin(elapsed * 2 + n.phase) * 0.2;
        const r = n.baseRadius * pulse;
        const dotAlpha = 0.35;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${lineColor}, ${dotAlpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(drawFrame);
    };

    resize();
    animationFrameId = window.requestAnimationFrame(drawFrame);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && canvas.parentElement) {
      observer = new ResizeObserver(resize);
      observer.observe(canvas.parentElement);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
