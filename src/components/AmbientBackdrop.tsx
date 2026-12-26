import React, { useEffect, useRef } from 'react';

interface AmbientBackdropProps {
  theme: 'dark' | 'light';
}

/**
 * Atmospheric CALM FLOW backdrop:
 * - Translucent organic blue/teal SVG wave ribbons
 * - Delicate architectural contour hairlines
 * - Subtle interactive particle constellation canvas (disabled under reduced-motion)
 */
export const AmbientBackdrop: React.FC<AmbientBackdropProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(48, Math.max(22, Math.floor((width * height) / 34000)));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.24,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.5 + 0.6,
      teal: Math.random() > 0.45,
    }));

    let mouseX = -999;
    let mouseY = -999;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        // Gentle cursor magnetism
        const dxm = mouseX - p.x;
        const dym = mouseY - p.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 170 && dm > 1) {
          p.x -= (dxm / dm) * 0.16;
          p.y -= (dym / dm) * 0.16;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.teal
          ? isDark
            ? 'rgba(45, 212, 191, 0.42)'
            : 'rgba(13, 148, 136, 0.26)'
          : isDark
            ? 'rgba(96, 165, 250, 0.36)'
            : 'rgba(36, 75, 154, 0.2)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.12 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${isDark ? '94, 234, 212' : '36, 75, 154'}, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, [theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Radial depth glows */}
      <div
        className="absolute -top-48 left-[15%] h-[600px] w-[820px] rounded-full blur-[110px]"
        style={{ background: 'var(--ambient-1)' }}
      />
      <div
        className="absolute top-[38%] -right-40 h-[560px] w-[680px] rounded-full blur-[120px]"
        style={{ background: 'var(--ambient-3)' }}
      />
      <div
        className="absolute -bottom-44 -left-24 h-[520px] w-[720px] rounded-full blur-[110px]"
        style={{ background: 'var(--ambient-2)' }}
      />

      {/* Sweeping organic wave ribbons */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="animate-wave-drift h-full w-full opacity-80"
        fill="none"
      >
        <defs>
          <linearGradient id="pres-wave-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B6FD8" stopOpacity={theme === 'dark' ? '0.16' : '0.14'} />
            <stop offset="55%" stopColor="#6366F1" stopOpacity={theme === 'dark' ? '0.08' : '0.06'} />
            <stop offset="100%" stopColor="#2DD4BF" stopOpacity={theme === 'dark' ? '0.14' : '0.12'} />
          </linearGradient>
          <linearGradient id="pres-wave-bot" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2DD4BF" stopOpacity={theme === 'dark' ? '0.12' : '0.1'} />
            <stop offset="50%" stopColor="#4F86F7" stopOpacity={theme === 'dark' ? '0.09' : '0.08'} />
            <stop offset="100%" stopColor="#163A6B" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path
          d="M320 -40 C 560 120, 910 10, 1210 185 C 1360 270, 1420 330, 1520 290 L 1520 -40 Z"
          fill="url(#pres-wave-top)"
        />
        <path
          d="M-80 680 C 190 560, 410 740, 710 650 C 1010 560, 1200 420, 1520 500 L 1520 940 L -80 940 Z"
          fill="url(#pres-wave-bot)"
        />
      </svg>

      {/* Architectural contour hairlines */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="animate-contour-drift absolute inset-0 h-full w-full"
        fill="none"
      >
        <g stroke="var(--contour-stroke)" strokeWidth="1.05">
          <path d="M-80 180 C 180 80, 400 250, 680 150 C 960 50, 1200 210, 1520 100" />
          <path d="M-80 212 C 195 112, 415 282, 695 182 C 975 82, 1215 242, 1520 132" />
          <path d="M-80 244 C 210 144, 430 314, 710 214 C 990 114, 1230 274, 1520 164" />
          <path d="M840 940 C 1020 770, 1180 790, 1340 660 C 1430 585, 1490 540, 1540 500" />
          <path d="M890 940 C 1070 792, 1220 808, 1380 682 C 1460 616, 1505 574, 1540 538" />
          <path d="M940 940 C 1120 814, 1260 826, 1420 704 C 1485 650, 1520 608, 1540 578" />
        </g>
      </svg>

      {/* Subtle interactive particle network */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
