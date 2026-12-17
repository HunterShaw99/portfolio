"use client";

import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  // Current velocity in px/s.
  vx: number;
  vy: number;
  // Resting drift velocity the node eases back to after a wave passes.
  driftX: number;
  driftY: number;
  radius: number;
  alpha: number;
  // 0..1 intensity boost while a click wave passes through this node.
  waveEnergy: number;
};

type Wave = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
};

// Tuning knobs.
const DENSITY = 1 / 6500; // nodes per square pixel of viewport
const MIN_NODES = 80;
const MAX_NODES = 220;
const DRIFT_SPEED = 9; // px/s
const CURSOR_LINK_RADIUS = 190; // px around cursor where links appear
const PAIR_DIST = 135; // max px between two linked nodes
const WAVE_SPEED = 380; // px/s expansion speed on click
const WAVE_BAND = 75; // px width of the travelling wavefront
const WAVE_PUSH = 240; // px/s² outward impulse as wave passes
const MAX_WAVES = 8;
const EASE_BACK = 3.2; // how quickly displaced nodes settle back to drift (per second)
const EDGE_MARGIN = 12; // px past viewport edge before wrapping
const SCROLL_PARALLAX = 0.12; // subtle vertical depth shift on scroll

function createNode(width: number, height: number): Node {
  const angle = Math.random() * Math.PI * 2;
  const speed = DRIFT_SPEED * (0.4 + Math.random() * 0.6);
  const driftX = Math.cos(angle) * speed;
  const driftY = Math.sin(angle) * speed;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: driftX,
    vy: driftY,
    driftX,
    driftY,
    radius: 0.9 + Math.random() * 1.1,
    alpha: 0.18 + Math.random() * 0.28,
    waveEnergy: 0,
  };
}

/**
 * Full-viewport constellation mesh with cursor-local links and click-triggered
 * wave ripples. Fixed behind page content and never intercepts pointer events.
 */
export default function ConstellationBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes: Node[] = [];
    const waves: Wave[] = [];
    const pointer = { x: 0, y: 0, active: false };

    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let lastScrollY = window.scrollY;

    const wrap = (value: number, limit: number) => {
      const span = limit + EDGE_MARGIN * 2;
      return ((((value + EDGE_MARGIN) % span) + span) % span) - EDGE_MARGIN;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle expanding shockwave rings.
      for (const w of waves) {
        const lifeFade = Math.max(0, 1 - w.radius / w.maxRadius);
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.22 * lifeFade * lifeFade).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // 2. Constellation links (near cursor or energized by a passing wave).
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        let aCursor = 0;
        if (pointer.active) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (d < CURSOR_LINK_RADIUS) aCursor = 1 - d / CURSOR_LINK_RADIUS;
        }
        const aAct = Math.max(aCursor, a.waveEnergy);
        if (aAct <= 0.02) continue;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (Math.abs(dx) > PAIR_DIST) continue;
          const dy = a.y - b.y;
          if (Math.abs(dy) > PAIR_DIST) continue;

          const dist = Math.hypot(dx, dy);
          if (dist > PAIR_DIST) continue;

          let bCursor = 0;
          if (pointer.active) {
            const d = Math.hypot(b.x - pointer.x, b.y - pointer.y);
            if (d < CURSOR_LINK_RADIUS) bCursor = 1 - d / CURSOR_LINK_RADIUS;
          }
          const bAct = Math.max(bCursor, b.waveEnergy);
          if (bAct <= 0.02) continue;

          const pairFade = 1 - dist / PAIR_DIST;
          const linkAlpha = Math.min(aAct, bAct) * pairFade * 0.34;
          if (linkAlpha < 0.01) continue;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${linkAlpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      // 3. Nodes.
      ctx.fillStyle = "#ffffff";
      for (const n of nodes) {
        let boost = n.waveEnergy * 0.6;
        if (pointer.active) {
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (d < CURSOR_LINK_RADIUS) {
            boost = Math.max(boost, (1 - d / CURSOR_LINK_RADIUS) * 0.45);
          }
        }
        const r = n.radius + n.waveEnergy * 1.1;
        ctx.globalAlpha = Math.min(1, n.alpha + boost);
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const update = (dt: number) => {
      // Advance active click waves.
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].radius += WAVE_SPEED * dt;
        if (waves[i].radius > waves[i].maxRadius) {
          waves.splice(i, 1);
        }
      }

      const ease = Math.min(1, EASE_BACK * dt);

      for (const n of nodes) {
        let energy = 0;

        for (const w of waves) {
          const dx = n.x - w.x;
          const dy = n.y - w.y;
          const dist = Math.hypot(dx, dy);
          const delta = Math.abs(dist - w.radius);

          if (delta < WAVE_BAND) {
            const bandFactor = Math.cos((delta / WAVE_BAND) * (Math.PI / 2));
            const lifeFade = Math.max(0, 1 - w.radius / w.maxRadius);
            const strength = bandFactor * bandFactor * lifeFade;

            if (strength > energy) energy = strength;

            if (dist > 0.5) {
              const push = WAVE_PUSH * strength * dt;
              n.vx += (dx / dist) * push;
              n.vy += (dy / dist) * push;
            }
          }
        }

        n.waveEnergy = Math.max(energy, n.waveEnergy - dt * 2.2);

        n.vx += (n.driftX - n.vx) * ease;
        n.vy += (n.driftY - n.vy) * ease;
        n.x = wrap(n.x + n.vx * dt, width);
        n.y = wrap(n.y + n.vy * dt, height);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      update(dt);
      draw();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const start = () => {
      if (frame || document.hidden || reduceMotion.matches) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const prevWidth = width;
      const prevHeight = height;
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (prevWidth > 0 && prevHeight > 0) {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;
        for (const n of nodes) {
          n.x *= scaleX;
          n.y *= scaleY;
        }
      }

      const target = Math.max(
        MIN_NODES,
        Math.min(MAX_NODES, Math.round(width * height * DENSITY)),
      );
      while (nodes.length < target) {
        nodes.push(createNode(width, height));
      }
      nodes.length = target;

      if (!frame) draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion.matches) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const x = event.clientX;
      const y = event.clientY;
      const maxRadius =
        Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) + 40;

      if (waves.length >= MAX_WAVES) waves.shift();
      waves.push({ x, y, radius: 0, maxRadius });
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      if (reduceMotion.matches || deltaY === 0 || height === 0) return;

      const shift = deltaY * SCROLL_PARALLAX;
      for (const n of nodes) {
        n.y = wrap(n.y - shift, height);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionPreferenceChange = () => {
      if (reduceMotion.matches) {
        stop();
        pointer.active = false;
        waves.length = 0;
        for (const n of nodes) n.waveEnergy = 0;
        draw();
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onMotionPreferenceChange);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
