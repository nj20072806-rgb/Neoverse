import { useEffect, useRef } from 'react';
import type { AuraTheme } from '../data/festivalData';

interface MarqueeTickerProps {
  auraTheme: AuraTheme;
}

const RIBBON_TEXT =
  'GAMING // HACKATHONS // WORKSHOPS // LIVE PERFORMANCES // ₹5,00,000+ PRIZE POOL';

export default function MarqueeTicker({ auraTheme }: MarqueeTickerProps) {
  const topTrackRef = useRef<HTMLDivElement | null>(null);
  const bottomTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let topOffset = 0;
    let bottomOffset = 0;
    let direction = 1;
    let rafId = 0;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;
      lastScrollY = currentY;
      if (Math.abs(delta) > 0.5) {
        direction = delta >= 0 ? 1 : -1;
        scrollVelocity = Math.min(28, Math.max(-28, scrollVelocity + delta * 0.18));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const animate = () => {
      scrollVelocity *= 0.92;
      const speed = 0.75 * direction + scrollVelocity * 0.28;
      const skewDeg = Math.max(-7, Math.min(7, scrollVelocity * 0.22));

      topOffset = (topOffset - speed) % 50;
      if (topOffset > 0) topOffset -= 50;

      bottomOffset = (bottomOffset + speed) % 50;
      if (bottomOffset > 0) bottomOffset -= 50;

      if (topTrackRef.current) {
        topTrackRef.current.style.transform = `translate3d(${topOffset.toFixed(3)}%, 0, 0) skewX(${skewDeg.toFixed(2)}deg)`;
      }
      if (bottomTrackRef.current) {
        bottomTrackRef.current.style.transform = `translate3d(${bottomOffset.toFixed(3)}%, 0, 0) skewX(${(-skewDeg).toFixed(2)}deg)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <div
      aria-label="Festival highlights ticker"
      className="relative z-10 overflow-hidden py-7"
    >
      {/* Top Angled Ribbon */}
      <div
        className={`-mx-6 -rotate-1 border-y py-3 backdrop-blur-xl transition-colors duration-500 ${
          isSolar
            ? 'border-[#FF007F]/45 bg-[#120414]/85'
            : 'border-[#00F3FF]/40 bg-[#050A14]/85'
        }`}
      >
        <div
          ref={topTrackRef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              aria-hidden={idx > 0}
              className="shrink-0 px-5 font-hud text-xs font-bold tracking-[0.22em] text-white uppercase sm:text-sm"
            >
              {RIBBON_TEXT}{' '}
              <span className={isSolar ? 'text-[#FF007F]' : 'text-[#CCFF00]'}>//</span>
            </span>
          ))}
        </div>
      </div>

      {/* Counter-Angled Dual-Direction Ribbon */}
      <div
        className={`-mx-6 mt-2 rotate-1 border-y py-2.5 backdrop-blur-xl transition-colors duration-500 ${
          isSolar
            ? 'border-[#8B5CF6]/45 bg-[#090514]/85'
            : 'border-[#CCFF00]/35 bg-[#070B10]/85'
        }`}
      >
        <div
          ref={bottomTrackRef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
              aria-hidden={idx > 0}
              className={`shrink-0 px-5 font-hud text-[11px] font-semibold tracking-[0.24em] uppercase sm:text-xs ${
                isSolar ? 'text-[#00F3FF]' : 'text-[#CCFF00]'
              }`}
            >
              DEC 18–19 2026 · SECTOR 14 ARENA · HOLOGRAPHIC EDITION · 40+ COLLEGES ·
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
