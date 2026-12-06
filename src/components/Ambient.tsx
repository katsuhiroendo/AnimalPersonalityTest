import React, { useEffect, useRef } from 'react';

interface AmbientProps {
  /** Pastel hex colors for the floating light motes */
  colors: string[];
  /** Swirl toward the center (used while matching) */
  swirl?: boolean;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  a: number;
  c: string;
  ph: number;
}

const hexA = (hex: string, alpha: number): string => {
  const h = hex.replace('#', '');
  const n = Number.parseInt(h.length === 3 ? h.replace(/./g, (ch) => ch + ch) : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

/**
 * Floating soft light motes behind every screen (same motif as いろこころ / てのひら日和).
 */
export const Ambient: React.FC<AmbientProps> = ({ colors, swirl = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const colorsRef = useRef(colors);
  const swirlRef = useRef(swirl);
  const motesRef = useRef<Mote[]>([]);

  useEffect(() => {
    colorsRef.current = colors;
    motesRef.current.forEach((m, i) => {
      if (i % 2 === 0) m.c = colors[i % colors.length];
    });
  }, [colors]);

  useEffect(() => {
    const wasSwirling = swirlRef.current;
    swirlRef.current = swirl;
    if (wasSwirling && !swirl) {
      motesRef.current.forEach((m) => {
        m.x = Math.random() * window.innerWidth;
        m.y = Math.random() * window.innerHeight;
      });
    }
  }, [swirl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawn = (initial: boolean): Mote => {
      const palette = colorsRef.current;
      return {
        x: Math.random() * window.innerWidth,
        y: initial ? Math.random() * window.innerHeight : window.innerHeight + 40,
        r: 6 + Math.random() * 34,
        vy: 0.08 + Math.random() * 0.32,
        vx: (Math.random() - 0.5) * 0.2,
        a: 0.12 + Math.random() * 0.28,
        c: palette[Math.floor(Math.random() * palette.length)],
        ph: Math.random() * Math.PI * 2,
      };
    };
    const count = reduceMotion ? 14 : Math.round(Math.min(46, window.innerWidth / 22));
    motesRef.current = Array.from({ length: count }, () => spawn(true));

    let t = 0;
    let raf = 0;
    const step = () => {
      t += 1;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      for (const m of motesRef.current) {
        if (swirlRef.current && !reduceMotion) {
          const dx = m.x - cx;
          const dy = m.y - cy;
          const d = Math.hypot(dx, dy) + 1;
          m.x += (-dy / d) * 3.2 - dx * 0.018;
          m.y += (dx / d) * 3.2 - dy * 0.018;
        } else if (!reduceMotion) {
          m.y -= m.vy;
          m.x += m.vx + Math.sin(t / 90 + m.ph) * 0.15;
          if (m.y < -60) Object.assign(m, spawn(false), { c: m.c });
        }
        const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
        g.addColorStop(0, hexA(m.c, m.a));
        g.addColorStop(1, hexA(m.c, 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = window.requestAnimationFrame(step);
    };
    step();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas id="ambient" ref={canvasRef} aria-hidden="true" />;
};
