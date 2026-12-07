"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  // Current velocity in px/s.
  vx: number;
  vy: number;
  // Resting drift velocity the particle eases back to after being pushed.
  driftX: number;
  driftY: number;
  radius: number;
  alpha: number;
};

// Tuning knobs.
const DENSITY = 1 / 9500; // particles per square pixel of canvas
const MIN_PARTICLES = 40;
const MAX_PARTICLES = 140;
const DRIFT_SPEED = 12; // px/s
const REPEL_RADIUS = 130; // px around the cursor that pushes dots away
const REPEL_STRENGTH = 700; // px/s² right at the cursor, fading to 0 at the radius
const EASE_BACK = 3; // how quickly a pushed dot returns to its drift (per second)
const EDGE_MARGIN = 10; // px a dot travels past an edge before wrapping around

function createParticle(width: number, height: number): Particle {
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
    radius: 0.8 + Math.random() * 1.4,
    alpha: 0.15 + Math.random() * 0.35,
  };
}

/**
 * Decorative canvas of slowly drifting dots that move away from the cursor.
 * Fills its nearest positioned ancestor and never intercepts pointer events.
 */
export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles: Particle[] = [];
    // Cursor position in viewport coordinates; converted per frame so it stays
    // correct while the page scrolls under a stationary cursor.
    const pointer = { clientX: 0, clientY: 0, active: false };
    let width = 0;
    let height = 0;
    let frame = 0;
    let lastTime = 0;
    let onScreen = true;

    const draw = (pointerX: number, pointerY: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      for (const p of particles) {
        let alpha = p.alpha;
        if (pointer.active) {
          // Dots brighten slightly as the cursor gets close.
          const dist = Math.hypot(p.x - pointerX, p.y - pointerY);
          if (dist < REPEL_RADIUS) alpha += (1 - dist / REPEL_RADIUS) * 0.4;
        }
        ctx.globalAlpha = Math.min(alpha, 1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const update = (dt: number, pointerX: number, pointerY: number) => {
      const ease = Math.min(1, EASE_BACK * dt);
      for (const p of particles) {
        if (pointer.active) {
          const dx = p.x - pointerX;
          const dy = p.y - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < REPEL_RADIUS && dist > 0.01) {
            const push = REPEL_STRENGTH * (1 - dist / REPEL_RADIUS) * dt;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }
        p.vx += (p.driftX - p.vx) * ease;
        p.vy += (p.driftY - p.vy) * ease;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < -EDGE_MARGIN) p.x = width + EDGE_MARGIN;
        else if (p.x > width + EDGE_MARGIN) p.x = -EDGE_MARGIN;
        if (p.y < -EDGE_MARGIN) p.y = height + EDGE_MARGIN;
        else if (p.y > height + EDGE_MARGIN) p.y = -EDGE_MARGIN;
      }
    };

    const tick = (now: number) => {
      // Clamp so a long pause (e.g. a background tab) doesn't fling the dots.
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const rect = canvas.getBoundingClientRect();
      const pointerX = pointer.clientX - rect.left;
      const pointerY = pointer.clientY - rect.top;
      update(dt, pointerX, pointerY);
      draw(pointerX, pointerY);
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const start = () => {
      if (frame || !onScreen || reduceMotion.matches) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = Math.max(
        MIN_PARTICLES,
        Math.min(MAX_PARTICLES, Math.round(width * height * DENSITY)),
      );
      while (particles.length < target) {
        particles.push(createParticle(width, height));
      }
      particles.length = target;

      // Resizing clears the canvas; repaint now when the loop isn't running.
      if (!frame) draw(0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onMotionPreferenceChange = () => {
      if (reduceMotion.matches) {
        // Leave the dots visible but frozen.
        stop();
        pointer.active = false;
        draw(0, 0);
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    intersectionObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    reduceMotion.addEventListener("change", onMotionPreferenceChange);

    resize();
    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
      style={{
        // Fade the dots out toward the bottom so the section edge isn't a hard cut.
        maskImage: "linear-gradient(to bottom, black 65%, transparent)",
        WebkitMaskImage: "linear-gradient(to bottom, black 65%, transparent)",
      }}
    />
  );
}
