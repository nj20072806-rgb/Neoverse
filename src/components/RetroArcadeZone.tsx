import { Gamepad2 } from 'lucide-react';
import { synthAudio } from '../utils/synthAudio';
import ScrollReveal from './ScrollReveal';

interface RetroArcadeZoneProps {
  onLaunchArcadeGame: () => void;
}

function PixelCabinetSvg() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-14 w-14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Cabinet outer silhouette */}
      <rect x="7" y="3" width="18" height="26" fill="#131026" />
      <rect x="6" y="4" width="1" height="24" fill="#00F3FF" />
      <rect x="25" y="4" width="1" height="24" fill="#00F3FF" />
      <rect x="7" y="2" width="18" height="1" fill="#00F3FF" />
      <rect x="7" y="29" width="18" height="1" fill="#00F3FF" />
      {/* Marquee header */}
      <rect x="8" y="4" width="16" height="4" fill="#FF007F" />
      <rect x="10" y="5" width="12" height="2" fill="#CCFF00" />
      {/* CRT screen */}
      <rect x="9" y="9" width="14" height="9" fill="#040308" />
      <rect x="11" y="11" width="2" height="2" fill="#00F3FF" />
      <rect x="15" y="11" width="2" height="2" fill="#CCFF00" />
      <rect x="19" y="11" width="2" height="2" fill="#00F3FF" />
      <rect x="14" y="15" width="4" height="2" fill="#FF007F" />
      {/* Control deck & joystick */}
      <rect x="8" y="19" width="16" height="3" fill="#221C42" />
      <rect x="11" y="17" width="1" height="2" fill="#CCFF00" />
      <rect x="10" y="16" width="3" height="2" fill="#FF007F" />
      <rect x="17" y="20" width="2" height="1" fill="#00F3FF" />
      <rect x="20" y="20" width="2" height="1" fill="#CCFF00" />
      {/* Coin slot */}
      <rect x="14" y="24" width="4" height="3" fill="#00F3FF" />
      <rect x="15" y="25" width="2" height="1" fill="#040308" />
    </svg>
  );
}

function PixelCrossedJoysticksSvg() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-14 w-14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Left joystick */}
      <rect x="4" y="19" width="11" height="6" fill="#23193E" />
      <rect x="4" y="18" width="11" height="1" fill="#FF007F" />
      <rect x="4" y="25" width="11" height="1" fill="#FF007F" />
      <rect x="9" y="11" width="2" height="7" fill="#00F3FF" />
      <rect x="7" y="7" width="6" height="4" fill="#FF007F" />
      <rect x="8" y="8" width="2" height="1" fill="#FFFFFF" />
      <rect x="12" y="21" width="2" height="2" fill="#CCFF00" />
      {/* Right joystick */}
      <rect x="17" y="19" width="11" height="6" fill="#23193E" />
      <rect x="17" y="18" width="11" height="1" fill="#00F3FF" />
      <rect x="17" y="25" width="11" height="1" fill="#00F3FF" />
      <rect x="21" y="11" width="2" height="7" fill="#FF007F" />
      <rect x="19" y="7" width="6" height="4" fill="#00F3FF" />
      <rect x="20" y="8" width="2" height="1" fill="#FFFFFF" />
      <rect x="18" y="21" width="2" height="2" fill="#CCFF00" />
      {/* Center spark */}
      <rect x="15" y="12" width="2" height="2" fill="#CCFF00" />
      <rect x="14" y="14" width="4" height="1" fill="#CCFF00" />
    </svg>
  );
}

function PixelVrVisorSvg() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="h-14 w-14"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Headstrap */}
      <rect x="3" y="12" width="3" height="6" fill="#8B5CF6" />
      <rect x="26" y="12" width="3" height="6" fill="#8B5CF6" />
      {/* Visor frame */}
      <rect x="6" y="9" width="20" height="12" fill="#171230" />
      <rect x="6" y="8" width="20" height="1" fill="#8B5CF6" />
      <rect x="6" y="21" width="20" height="1" fill="#8B5CF6" />
      <rect x="5" y="9" width="1" height="12" fill="#8B5CF6" />
      <rect x="26" y="9" width="1" height="12" fill="#8B5CF6" />
      {/* Glowing lens */}
      <rect x="8" y="11" width="16" height="8" fill="#040308" />
      <rect x="9" y="13" width="14" height="2" fill="#00F3FF" />
      <rect x="11" y="16" width="10" height="1" fill="#FF007F" />
      <rect x="14" y="19" width="4" height="2" fill="#040308" />
      {/* Top sensor */}
      <rect x="14" y="6" width="4" height="2" fill="#CCFF00" />
    </svg>
  );
}

const ARCADE_ATTRACTIONS = [
  {
    id: 'eight-bit-classics',
    title: '8-Bit Classics',
    badge: 'High Score: 999,990 PTS',
    description:
      'Original upright CRT cabinets running pixel-perfect shoot-em-ups, vector racers, and coin-op leaderboards.',
    boxClass: 'pixel-box-cyan',
    badgeColor: 'text-[#CCFF00]',
    icon: <PixelCabinetSvg />,
  },
  {
    id: 'multiplayer-arenas',
    title: 'Multiplayer Battle Arenas',
    badge: '4P Local Co-Op',
    description:
      'Side-by-side four-player arcade fight sticks and co-op brawler stations built for instant campus rivalries.',
    boxClass: 'pixel-box-magenta',
    badgeColor: 'text-[#FF007F]',
    icon: <PixelCrossedJoysticksSvg />,
  },
  {
    id: 'vr-retro-sims',
    title: 'VR Retro Simulators',
    badge: '360° Synth-Grid',
    description:
      'Step inside low-poly wireframe cyber-arenas with wireless motion headsets and spatial synthwave audio.',
    boxClass: 'pixel-box-violet',
    badgeColor: 'text-[#00F3FF]',
    icon: <PixelVrVisorSvg />,
  },
];

export default function RetroArcadeZone({ onLaunchArcadeGame }: RetroArcadeZoneProps) {
  const handleEnterArcade = () => {
    synthAudio.playCoinInsert();
    onLaunchArcadeGame();
  };

  return (
    <section
      id="arcade-zone"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#060312] py-24 sm:py-28"
    >
      {/* Glowing Perspective Synth-Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 left-0 -z-10 h-64 overflow-hidden opacity-70"
      >
        <div className="synth-grid-floor h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060312] via-transparent to-[#060312]/90" />
      </div>

      {/* Horizontal CRT Scanline Overlay */}
      <div aria-hidden="true" className="crt-scanlines pointer-events-none absolute inset-0 -z-10" />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-pixel text-[10px] tracking-[0.18em] text-[#CCFF00] uppercase sm:text-xs">
              INSERT COIN · LEVEL 01
            </p>
            <h2
              className="mt-4 font-pixel text-xl leading-relaxed text-white sm:text-2xl md:text-[1.75rem]"
              style={{
                textShadow: '3px 3px 0px #FF007F, -2px -2px 0px #00F3FF',
                textWrap: 'balance',
              }}
            >
              NEONVERSE: Retro Arcade Gaming Zone
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Step off the main hackathon floor into glowing CRT scanlines and pure 8-bit
              nostalgia. Challenge friends on upright coin-op cabinets, four-player fight decks,
              and 360-degree synth-grid VR pods all weekend.
            </p>
          </div>
        </ScrollReveal>

        {/* 3-Card Gaming Attractions Grid with Stepped Pixel Borders */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {ARCADE_ATTRACTIONS.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 90}>
              <article
                className={`relative flex h-full flex-col justify-between bg-[#090618]/90 p-7 transition-transform duration-200 hover:-translate-y-1.5 ${item.boxClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-16 w-16 items-center justify-center bg-[#040308] p-1">
                      {item.icon}
                    </div>
                    <span
                      className={`font-pixel text-[9px] leading-relaxed tracking-wider uppercase tabular-nums ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-pixel text-sm leading-relaxed text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-3 font-pixel text-[9px] text-slate-400">
                  FREE PLAY WITH ANY PASS
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        {/* High-Contrast Pulsing Pixel CTA */}
        <ScrollReveal delayMs={180}>
          <div className="mt-14 flex flex-col items-center text-center">
            <button
              type="button"
              data-magnetic
              onClick={handleEnterArcade}
              className="animate-pixel-cta inline-flex cursor-pointer items-center gap-3.5 bg-[#040308] px-8 py-4 font-pixel text-xs text-[#CCFF00] transition-transform duration-150 hover:scale-[1.03] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CCFF00] sm:text-sm"
            >
              <Gamepad2 className="h-5 w-5 shrink-0 text-[#00F3FF]" />
              ENTER THE ARCADE
            </button>
            <p className="mt-4 font-hud text-[11px] tracking-wider text-slate-400 uppercase">
              Launches playable 8-bit NEON-BLASTER cabinet right in your browser
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
