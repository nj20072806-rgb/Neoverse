import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import type { AccentTone } from '../data/festivalData';

interface TiltCardProps {
  children: ReactNode;
  accent?: AccentTone;
  className?: string;
}

const SPOTLIGHT_RGB: Record<AccentTone, string> = {
  cyan: 'rgba(0, 243, 255, 0.24)',
  lime: 'rgba(204, 255, 0, 0.2)',
  violet: 'rgba(139, 92, 246, 0.26)',
  magenta: 'rgba(255, 0, 127, 0.24)',
};

export default function TiltCard({
  children,
  accent = 'cyan',
  className = '',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  );
  const [spotPos, setSpotPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    setSpotPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      active: true,
    });

    if (!prefersReduced) {
      const rotateY = (relX - 0.5) * 9;
      const rotateX = (0.5 - relY) * 9;
      setTransformStyle(
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      );
    }
  };

  const handleMouseLeave = () => {
    setSpotPos((prev) => ({ ...prev, active: false }));
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={cardRef}
      data-magnetic="card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: spotPos.active
          ? 'transform 0.08s ease-out'
          : 'transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        style={{
          opacity: spotPos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotPos.x}% ${spotPos.y}%, ${SPOTLIGHT_RGB[accent]}, transparent 64%)`,
        }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-200"
      />
      {children}
    </div>
  );
}
