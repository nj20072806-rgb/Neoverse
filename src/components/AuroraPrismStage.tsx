import { useEffect, useRef } from 'react';
import type { AuraTheme } from '../data/festivalData';

interface AuroraPrismStageProps {
  auraTheme: AuraTheme;
}

interface PrismParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  colorIdx: 0 | 1 | 2;
}

export default function AuroraPrismStage({ auraTheme }: AuroraPrismStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<AuraTheme>(auraTheme);

  useEffect(() => {
    auraRef.current = auraTheme;
  }, [auraTheme]);

  // Smooth lerp screen-perspective parallax + particle depth field
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion) return;
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    let width = canvas ? (canvas.width = window.innerWidth) : window.innerWidth;
    let height = canvas ? (canvas.height = window.innerHeight) : window.innerHeight;

    const particles: PrismParticle[] = Array.from(
      { length: Math.min(54, Math.max(24, Math.floor(width / 28))) },
      () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.4 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.12 - Math.random() * 0.25,
        size: 1 + Math.random() * 2,
        colorIdx: Math.floor(Math.random() * 3) as 0 | 1 | 2,
      }),
    );

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (canvas) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const tick = () => {
      if (!prefersReducedMotion) {
        currentX += (targetX - currentX) * 0.075;
        currentY += (targetY - currentY) * 0.075;
        document.documentElement.style.setProperty('--px', currentX.toFixed(4));
        document.documentElement.style.setProperty('--py', currentY.toFixed(4));
      }

      if (ctx) {
        const isSolar = auraRef.current === 'magenta-violet';
        const palette = isSolar
          ? ['rgba(255, 0, 127,', 'rgba(139, 92, 246,', 'rgba(0, 243, 255,']
          : ['rgba(0, 243, 255,', 'rgba(204, 255, 0,', 'rgba(139, 92, 246,'];

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (!prefersReducedMotion) {
            p.x += p.vx * p.z;
            p.y += p.vy * p.z;
            if (p.y < -12) {
              p.y = height + 12;
              p.x = Math.random() * width;
            }
            if (p.x < -12) p.x = width + 12;
            if (p.x > width + 12) p.x = -12;
          }

          const px = p.x - currentX * 26 * p.z;
          const py = p.y - currentY * 22 * p.z;
          const alpha = 0.28 + p.z * 0.36;

          ctx.fillStyle = `${palette[p.colorIdx]} ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, p.size * p.z, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#040308]">
      {/* Layer 1: Shifting Aurora Plasma Orbs with smooth lerp parallax */}
      <div className="parallax-aurora absolute -inset-24 transition-transform duration-75 will-change-transform">
        <div
          className={`absolute top-[6%] left-[12%] h-[460px] w-[460px] rounded-full blur-[150px] transition-colors duration-700 ${
            isSolar ? 'bg-[#FF007F]/22' : 'bg-[#00F3FF]/18'
          }`}
        />
        <div
          className={`absolute top-[38%] right-[8%] h-[520px] w-[520px] rounded-full blur-[165px] transition-colors duration-700 ${
            isSolar ? 'bg-[#8B5CF6]/26' : 'bg-[#CCFF00]/14'
          }`}
        />
        <div
          className={`absolute bottom-[4%] left-[28%] h-[440px] w-[440px] rounded-full blur-[155px] transition-colors duration-700 ${
            isSolar ? 'bg-[#00F3FF]/15' : 'bg-[#8B5CF6]/24'
          }`}
        />
      </div>

      {/* Layer 2: Floating 3D Geometric Prism Rings */}
      <div
        className="parallax-rings absolute inset-0 flex items-center justify-center will-change-transform"
        style={{ perspective: '1200px' }}
      >
        <div
          className={`h-[560px] w-[560px] rounded-full border transition-colors duration-700 sm:h-[720px] sm:w-[720px] ${
            isSolar ? 'border-[#FF007F]/12' : 'border-[#00F3FF]/12'
          }`}
          style={{ transform: 'rotateX(64deg) rotateY(-12deg)' }}
        />
        <div
          className={`absolute h-[420px] w-[420px] rounded-full border border-dashed transition-colors duration-700 sm:h-[540px] sm:w-[540px] ${
            isSolar ? 'border-[#8B5CF6]/20' : 'border-[#CCFF00]/16'
          }`}
          style={{ transform: 'rotateX(70deg) rotateY(18deg)' }}
        />
      </div>

      {/* Layer 3: Canvas Depth Particle Field */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Layer 4: Subtle SVG Film-Grain Noise Overlay */}
      <div className="film-grain-overlay absolute inset-0" />
    </div>
  );
}
