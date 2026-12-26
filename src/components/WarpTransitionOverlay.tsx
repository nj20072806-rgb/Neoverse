import type { AuraTheme } from '../data/festivalData';

interface WarpTransitionOverlayProps {
  warpKey: number;
  auraTheme: AuraTheme;
}

export default function WarpTransitionOverlay({
  warpKey,
  auraTheme,
}: WarpTransitionOverlayProps) {
  if (warpKey === 0) return null;

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <div
      key={warpKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      <div
        className={`animate-warp-flash h-24 w-full ${
          isSolar
            ? 'bg-gradient-to-b from-transparent via-[#FF007F]/35 to-transparent shadow-[0_0_40px_rgba(255,0,127,0.65)]'
            : 'bg-gradient-to-b from-transparent via-[#00F3FF]/35 to-transparent shadow-[0_0_40px_rgba(0,243,255,0.65)]'
        }`}
      />
    </div>
  );
}
