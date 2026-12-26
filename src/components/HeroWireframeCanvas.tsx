import { useEffect, useRef } from 'react';
import type { AuraTheme } from '../data/festivalData';

interface HeroWireframeCanvasProps {
  auraTheme: AuraTheme;
}

// Golden ratio icosahedron geometry (12 vertices, 30 edges)
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTICES: [number, number, number][] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const ICOSAHEDRON_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [9, 8], [8, 6], [6, 2], [2, 4],
  [1, 9], [5, 4], [11, 2], [10, 6], [7, 8],
  [9, 5], [4, 11], [2, 10], [6, 7], [8, 1],
];

export default function HeroWireframeCanvas({ auraTheme }: HeroWireframeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<AuraTheme>(auraTheme);

  useEffect(() => {
    auraRef.current = auraTheme;
  }, [auraTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;

    const syncSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
    };

    syncSize();
    window.addEventListener('resize', syncSize);

    let mouseTargetX = 0;
    let mouseTargetY = 0;
    let mouseLerpX = 0;
    let mouseLerpY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouseTargetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTargetY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let angleY = 0.4;
    let angleX = 0.25;
    let rafId = 0;

    const draw = () => {
      if (!prefersReduced) {
        mouseLerpX += (mouseTargetX - mouseLerpX) * 0.06;
        mouseLerpY += (mouseTargetY - mouseLerpY) * 0.06;
        angleY += 0.0045 + mouseLerpX * 0.006;
        angleX += 0.002 + mouseLerpY * 0.004;
      }

      ctx.clearRect(0, 0, width, height);

      const isSolar = auraRef.current === 'magenta-violet';
      const primaryRgb = isSolar ? '255, 0, 127' : '0, 243, 255';
      const secondaryRgb = isSolar ? '139, 92, 246' : '204, 255, 0';

      const radius = Math.min(width, height) * 0.37;
      const cx = width * 0.5 + mouseLerpX * 26;
      const cy = height * 0.48 + mouseLerpY * 18;
      const fov = 3.2;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = RAW_VERTICES.map(([vx, vy, vz]) => {
        // Rotate Y
        const x1 = vx * cosY - vz * sinY;
        const z1 = vz * cosY + vx * sinY;
        // Rotate X
        const y2 = vy * cosX - z1 * sinX;
        const z2 = z1 * cosX + vy * sinX;

        const scale = fov / (fov - z2);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
        };
      });

      // Draw wireframe edges
      ctx.lineWidth = 1.25;
      for (let i = 0; i < ICOSAHEDRON_EDGES.length; i++) {
        const [aIdx, bIdx] = ICOSAHEDRON_EDGES[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.45, 0.22 + avgZ * 0.18));

        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(${secondaryRgb}, ${(alpha * 0.85).toFixed(3)})`
            : `rgba(${primaryRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw glowing vertex nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const alpha = Math.max(0.2, Math.min(0.8, 0.45 + p.z * 0.3));
        ctx.fillStyle = `rgba(${i % 2 === 0 ? primaryRgb : secondaryRgb}, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.z > 0 ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', syncSize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
    />
  );
}
