import { useEffect, useState } from 'react';
import type { AuraTheme } from '../data/festivalData';

interface ScrollProgressLaserProps {
  auraTheme: AuraTheme;
}

export default function ScrollProgressLaser({ auraTheme }: ScrollProgressLaserProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[70] h-[2.5px] bg-white/5"
    >
      <div
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: 'left center',
        }}
        className={`h-full w-full transition-colors duration-500 ${
          isSolar
            ? 'bg-gradient-to-r from-[#FF007F] via-[#8B5CF6] to-[#00F3FF] shadow-[0_0_12px_rgba(255,0,127,0.85)]'
            : 'bg-gradient-to-r from-[#00F3FF] via-[#CCFF00] to-[#8B5CF6] shadow-[0_0_12px_rgba(0,243,255,0.85)]'
        }`}
      />
    </div>
  );
}
