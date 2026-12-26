import { useEffect, useRef, useState } from 'react';
import type { AuraTheme } from '../data/festivalData';
import { synthAudio } from '../utils/synthAudio';

interface MagneticCursorProps {
  auraTheme: AuraTheme;
}

export default function MagneticCursor({ auraTheme }: MagneticCursorProps) {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [snapped, setSnapped] = useState(false);
  const lastHoveredRef = useRef<Element | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;

    if (!isFinePointer || prefersReduced || !isDesktop) {
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let dotX = targetX;
    let dotY = targetY;
    let ringScale = 1;
    let currentScale = 1;

    const handlePointerMove = (event: PointerEvent) => {
      const magneticTarget = (event.target as HTMLElement | null)?.closest('[data-magnetic]');

      if (magneticTarget) {
        const rect = magneticTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Magnetic pull toward target center while still tracking pointer
        const isCard = magneticTarget.getAttribute('data-magnetic') === 'card';
        const pull = isCard ? 0.12 : 0.36;
        targetX = event.clientX + (centerX - event.clientX) * pull;
        targetY = event.clientY + (centerY - event.clientY) * pull;
        ringScale = isCard ? 1.45 : 1.75;
        setSnapped(true);

        if (lastHoveredRef.current !== magneticTarget) {
          lastHoveredRef.current = magneticTarget;
          if (!isCard) {
            synthAudio.playHoverClick();
          }
        }
      } else {
        targetX = event.clientX;
        targetY = event.clientY;
        ringScale = 1;
        setSnapped(false);
        lastHoveredRef.current = null;
      }

      dotX = event.clientX;
      dotY = event.clientY;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    const animate = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      currentScale += (ringScale - currentScale) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${currentScale.toFixed(3)})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX - 3}px, ${dotY - 3}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) {
    return null;
  }

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[100] h-9 w-9 rounded-full border transition-colors duration-200 will-change-transform ${
          snapped
            ? isSolar
              ? 'border-[#FF007F] bg-[#FF007F]/12 shadow-[0_0_20px_rgba(255,0,127,0.5)]'
              : 'border-[#CCFF00] bg-[#CCFF00]/12 shadow-[0_0_20px_rgba(204,255,0,0.5)]'
            : isSolar
              ? 'border-[#FF007F]/65 shadow-[0_0_12px_rgba(255,0,127,0.3)]'
              : 'border-[#00F3FF]/70 shadow-[0_0_12px_rgba(0,243,255,0.3)]'
        }`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[101] h-1.5 w-1.5 rounded-full will-change-transform ${
          isSolar ? 'bg-[#FF007F]' : 'bg-[#CCFF00]'
        }`}
      />
    </>
  );
}
