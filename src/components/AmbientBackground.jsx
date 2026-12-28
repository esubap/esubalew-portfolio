import { useEffect, useRef } from 'react';

export default function AmbientBackground({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(46, Math.max(20, Math.floor(width / 34)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.5 + 0.6,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';
      const dotColor = isDark ? 'rgba(125, 211, 252, 0.42)' : 'rgba(37, 99, 235, 0.24)';
      const lineRGB = isDark ? '99, 102, 241' : '37, 99, 235';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * (isDark ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-arch-grid opacity-70" />

      {/* Top electric blue aurora orb */}
      <div
        className="animate-drift absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--glow-blue) 0%, transparent 70%)' }}
      />

      {/* Right purple aurora orb */}
      <div
        className="animate-drift absolute top-1/3 -right-32 h-[540px] w-[540px] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, var(--glow-purple) 0%, transparent 70%)',
          animationDelay: '-6s',
        }}
      />

      {/* Bottom ambient pool */}
      <div
        className="absolute -bottom-48 left-1/3 h-[460px] w-[620px] rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, var(--glow-blue) 0%, transparent 72%)' }}
      />

      {/* Interactive subtle constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />

      {/* Radial vignette mask for clean text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--bg-primary)] opacity-80" />
    </div>
  );
}
