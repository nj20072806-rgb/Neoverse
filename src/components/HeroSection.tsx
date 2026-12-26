import { ArrowDownRight, Cpu, Sparkles, Ticket, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_IMAGE_URL, type AuraTheme } from '../data/festivalData';
import HeroWireframeCanvas from './HeroWireframeCanvas';

interface HeroSectionProps {
  auraTheme: AuraTheme;
  onOpenRegister: (defaultSelection?: string) => void;
  onExploreLineup: () => void;
}

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTargetTimestamp(): number {
  const fixedTarget = new Date('2026-12-18T10:00:00').getTime();
  const now = Date.now();
  if (fixedTarget > now + 60_000) {
    return fixedTarget;
  }
  return now + 14 * 24 * 60 * 60 * 1000;
}

function computeRemaining(targetMs: number): CountdownState {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export default function HeroSection({
  auraTheme,
  onOpenRegister,
  onExploreLineup,
}: HeroSectionProps) {
  const [targetMs] = useState<number>(() => getTargetTimestamp());
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeRemaining(targetMs),
  );
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCountdown(computeRemaining(targetMs));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  const timerUnits = [
    { label: 'Days', value: padTwo(countdown.days) },
    { label: 'Hours', value: padTwo(countdown.hours) },
    { label: 'Minutes', value: padTwo(countdown.minutes) },
    { label: 'Seconds', value: padTwo(countdown.seconds) },
  ];

  const isSolar = auraTheme === 'magenta-violet';

  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      {/* Stage Photography Layer with Measured Scrim */}
      <div className="absolute inset-0 -z-20 bg-[#040308]">
        {!heroImageError ? (
          <img
            src={HERO_IMAGE_URL}
            alt="NEONVERSE futuristic main stage illuminated by volumetric lasers"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageError(true)}
            className="h-full w-full object-cover object-center opacity-28"
          />
        ) : null}
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#040308]/85 via-[#040308]/60 to-[#040308]"
      />

      {/* Interactive 3D Rotating Wireframe Icosahedron */}
      <HeroWireframeCanvas auraTheme={auraTheme} />

      <div className="mx-auto max-w-[1200px] px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:px-8 lg:pt-28">
        {/* Levitating Holographic Event Badges */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
          <div className="animate-holo-float-1 spatial-glass prismatic-border inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs text-slate-100">
            <Trophy className="h-3.5 w-3.5 text-[#CCFF00]" />
            <span className="font-hud text-[11px] font-semibold tracking-wider">
              ₹5,00,000+ PRIZES
            </span>
          </div>

          <div className="animate-holo-float-2 spatial-glass prismatic-border inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs text-slate-100">
            <Cpu className="h-3.5 w-3.5 text-[#00F3FF]" />
            <span className="font-hud text-[11px] font-semibold tracking-wider">
              48H TECH &amp; ESPORTS
            </span>
          </div>

          <div className="animate-holo-float-3 spatial-glass prismatic-border inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs text-slate-100">
            <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span className="font-hud text-[11px] font-semibold tracking-wider">
              DEC 18–19 · SECTOR 14
            </span>
          </div>
        </div>

        {/* Parallax Hero Typography Lockup */}
        <div className="parallax-hero-text mx-auto max-w-5xl text-center will-change-transform">
          <h1
            className="font-display text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-6xl lg:text-[5.25rem] lg:leading-[0.98]"
            style={{ textWrap: 'balance' }}
          >
            <span className="kinetic-line-1 block">ENTER THE</span>
            <span
              className={`kinetic-line-2 mt-1 block bg-clip-text text-transparent transition-all duration-500 ${
                isSolar
                  ? 'bg-gradient-to-r from-[#FF007F] via-[#8B5CF6] to-[#00F3FF]'
                  : 'bg-gradient-to-r from-[#00F3FF] via-[#CCFF00] to-[#8B5CF6]'
              }`}
              style={{
                filter: isSolar
                  ? 'drop-shadow(0 0 30px rgba(255, 0, 127, 0.35))'
                  : 'drop-shadow(0 0 30px rgba(0, 243, 255, 0.32))',
              }}
            >
              NEONVERSE
            </span>
          </h1>

          <p className="kinetic-line-3 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            A 48-hour convergence of collegiate esports brackets, 24-hour AI and Web3 hacking,
            retro CRT arcade cabinets, and live electronic performances.
          </p>

          {/* Live Ticking Orbitron Countdown Clock */}
          <div
            aria-label="Countdown to festival launch"
            className="mx-auto mt-10 grid max-w-xl grid-cols-4 gap-3 sm:gap-4"
          >
            {timerUnits.map((unit) => (
              <div
                key={unit.label}
                className="spatial-glass prismatic-border rounded-xl border border-white/10 px-2 py-4 sm:px-4 sm:py-5"
              >
                <div className="font-hud text-2xl font-bold tracking-tight text-white tabular-nums sm:text-4xl">
                  {unit.value}
                </div>
                <div className="mt-1.5 font-hud text-[10px] font-semibold tracking-[0.16em] text-slate-400 uppercase sm:text-[11px]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>

          {/* Dual Magnetic CTAs */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              data-magnetic
              onClick={() => onOpenRegister('Pass: All-Access VIP (₹599)')}
              className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg px-8 py-3 font-hud text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] sm:w-auto ${
                isSolar
                  ? 'bg-gradient-to-r from-[#FF007F] to-[#8B5CF6] text-white shadow-[0_0_30px_rgba(255,0,127,0.42)]'
                  : 'bg-gradient-to-r from-[#00F3FF] to-[#CCFF00] text-[#040308] shadow-[0_0_30px_rgba(0,243,255,0.4)]'
              }`}
            >
              <Ticket className="h-4 w-4 shrink-0" />
              Claim Festival Pass
            </button>

            <button
              type="button"
              data-magnetic
              onClick={onExploreLineup}
              className="spatial-glass inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-white/20 px-8 py-3 font-hud text-xs font-bold tracking-wider text-white uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 hover:shadow-[0_0_26px_rgba(139,92,246,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:w-auto"
            >
              Explore Lineup
              <ArrowDownRight className="h-4 w-4 shrink-0 text-[#CCFF00]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
