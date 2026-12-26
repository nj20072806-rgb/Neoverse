import {
  GripHorizontal,
  Maximize2,
  Minimize2,
  Radio,
  Ticket,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';
import { RADAR_TELEMETRY_METERS, type AuraTheme } from '../data/festivalData';
import { synthAudio } from '../utils/synthAudio';

interface FloatingHudWidgetsProps {
  auraTheme: AuraTheme;
  onToggleAuraTheme: () => void;
  onOpenRegister: (defaultSelection?: string) => void;
}

interface DragOffset {
  x: number;
  y: number;
}

function useDraggableDesktop() {
  const [offset, setOffset] = useState<DragOffset>({ x: 0, y: 0 });
  const dragOriginRef = useRef<{
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
  } | null>(null);

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (window.innerWidth < 768) return;
    if ((event.target as HTMLElement).closest('button')) return;

    event.preventDefault();
    dragOriginRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      baseX: offset.x,
      baseY: offset.y,
    };

    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (!dragOriginRef.current) return;
      const dx = moveEvent.clientX - dragOriginRef.current.startX;
      const dy = moveEvent.clientY - dragOriginRef.current.startY;
      setOffset({
        x: Math.max(-520, Math.min(520, dragOriginRef.current.baseX + dx)),
        y: Math.max(-420, Math.min(420, dragOriginRef.current.baseY + dy)),
      });
    };

    const handlePointerUp = () => {
      dragOriginRef.current = null;
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  return { offset, handlePointerDown, resetOffset: () => setOffset({ x: 0, y: 0 }) };
}

function getLiveCountdownShort(): string {
  const target = new Date('2026-12-18T10:00:00').getTime();
  const now = Date.now();
  const diff = target > now ? target - now : 14 * 24 * 60 * 60 * 1000;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d)}D:${pad(h)}H:${pad(m)}M:${pad(s)}S`;
}

interface SpatialHeaderProps {
  title: string;
  icon: ReactNode;
  minimized: boolean;
  onToggleMinimize: () => void;
  onClose: () => void;
  onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
  accentClass?: string;
}

function SpatialHeader({
  title,
  icon,
  minimized,
  onToggleMinimize,
  onClose,
  onPointerDown,
  accentClass = 'text-[#00F3FF]',
}: SpatialHeaderProps) {
  return (
    <div
      onPointerDown={onPointerDown}
      title="Drag to reposition"
      className="flex cursor-grab items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3 py-2 select-none active:cursor-grabbing"
    >
      <div className="flex min-w-0 items-center gap-2">
        <GripHorizontal className="hidden h-3.5 w-3.5 shrink-0 text-slate-500 md:block" />
        {icon}
        <span
          className={`truncate font-hud text-[9.5px] font-bold tracking-[0.14em] uppercase ${accentClass}`}
        >
          {title}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          data-magnetic
          onClick={onToggleMinimize}
          aria-label={minimized ? `Maximize ${title}` : `Minimize ${title}`}
          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          {minimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
        </button>
        <button
          type="button"
          data-magnetic
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded text-slate-400 transition-colors hover:bg-[#FF007F]/20 hover:text-[#FF007F]"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

export default function FloatingHudWidgets({
  auraTheme,
  onToggleAuraTheme,
  onOpenRegister,
}: FloatingHudWidgetsProps) {
  // Window 1: NEON-RADAR // LIVE TELEMETRY
  const [radarVisible, setRadarVisible] = useState(true);
  const [radarMinimized, setRadarMinimized] = useState(false);
  const [meterTick, setMeterTick] = useState(0);
  const radarDrag = useDraggableDesktop();

  // Window 2: VIBE ENGINE // OVERDRIVE SWITCH
  const [vibeVisible, setVibeVisible] = useState(true);
  const [vibeMinimized, setVibeMinimized] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const vibeDrag = useDraggableDesktop();

  // Window 3: FLOATING HOLO-PASS DOCK
  const [holoVisible, setHoloVisible] = useState(true);
  const [holoMinimized, setHoloMinimized] = useState(false);
  const [shortClock, setShortClock] = useState(() => getLiveCountdownShort());
  const holoDrag = useDraggableDesktop();

  useEffect(() => {
    const id = window.setInterval(() => {
      setShortClock(getLiveCountdownShort());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setMeterTick((prev) => (prev + 1) % 3);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  const handleToggleAudio = () => {
    const next = !audioEnabled;
    setAudioEnabled(next);
    synthAudio.setEnabled(next);
    if (next) {
      synthAudio.playWarpChime();
    }
  };

  const handleWarpModeToggle = () => {
    onToggleAuraTheme();
    synthAudio.playWarpChime();
  };

  const isSolar = auraTheme === 'magenta-violet';
  const anyClosed = !radarVisible || !vibeVisible || !holoVisible;

  return (
    <>
      {/* WINDOW 3: TOP-RIGHT "HOLO-PASS DOCK" FLOATING PILL */}
      {holoVisible && (
        <aside
          aria-label="HOLO-PASS DOCK"
          style={{
            transform: `translate3d(${holoDrag.offset.x}px, ${holoDrag.offset.y}px, 0)`,
          }}
          className="fixed top-20 right-4 z-30 hidden sm:block"
        >
          <div className="spatial-glass prismatic-border overflow-hidden rounded-full border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.65)]">
            <div
              onPointerDown={holoDrag.handlePointerDown}
              className="flex cursor-grab items-center gap-2 px-3 py-1.5 select-none active:cursor-grabbing"
            >
              <GripHorizontal className="hidden h-3 w-3 shrink-0 text-slate-500 md:block" />

              {!holoMinimized ? (
                <button
                  type="button"
                  data-magnetic
                  onClick={() => onOpenRegister('Pass: Competitor Pass (₹299)')}
                  className="inline-flex cursor-pointer items-center gap-2.5 text-left whitespace-nowrap focus-visible:outline-none"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                        isSolar ? 'bg-[#FF007F]' : 'bg-[#CCFF00]'
                      }`}
                    />
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${
                        isSolar ? 'bg-[#FF007F]' : 'bg-[#CCFF00]'
                      }`}
                    />
                  </span>
                  <Ticket className="h-3.5 w-3.5 shrink-0 text-[#00F3FF]" />
                  <span className="font-hud text-[10px] font-semibold tracking-wider text-slate-300 tabular-nums">
                    {shortClock}
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span
                    className={`font-hud text-[10px] font-bold tracking-wider ${
                      isSolar ? 'text-[#FF007F]' : 'text-[#CCFF00]'
                    }`}
                  >
                    14 PASSES LEFT
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  data-magnetic
                  onClick={() => setHoloMinimized(false)}
                  className="cursor-pointer font-hud text-[10px] font-bold text-[#CCFF00] whitespace-nowrap"
                >
                  HOLO-PASS (14)
                </button>
              )}

              <div className="ml-1 flex items-center gap-0.5 border-l border-white/15 pl-1.5">
                <button
                  type="button"
                  data-magnetic
                  onClick={() => setHoloMinimized((prev) => !prev)}
                  aria-label={holoMinimized ? 'Expand Holo-Pass dock' : 'Minimize Holo-Pass dock'}
                  className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {holoMinimized ? (
                    <Maximize2 className="h-2.5 w-2.5" />
                  ) : (
                    <Minimize2 className="h-2.5 w-2.5" />
                  )}
                </button>
                <button
                  type="button"
                  data-magnetic
                  onClick={() => setHoloVisible(false)}
                  aria-label="Close Holo-Pass dock"
                  className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-[#FF007F]/20 hover:text-[#FF007F]"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* WINDOW 1: BOTTOM-LEFT "NEON-RADAR // LIVE" */}
      {radarVisible && (
        <aside
          aria-label="NEON-RADAR LIVE HUD"
          style={{
            transform: `translate3d(${radarDrag.offset.x}px, ${radarDrag.offset.y}px, 0)`,
          }}
          className="fixed bottom-4 left-4 z-30 hidden md:block"
        >
          {radarMinimized ? (
            <div className="spatial-glass prismatic-border flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-[#00F3FF]" />
              <button
                type="button"
                data-magnetic
                onClick={() => setRadarMinimized(false)}
                className="cursor-pointer font-hud text-[10px] font-bold tracking-wider text-[#00F3FF]"
              >
                NEON-RADAR // LIVE
              </button>
              <button
                type="button"
                data-magnetic
                onClick={() => setRadarVisible(false)}
                aria-label="Close NEON-RADAR"
                className="cursor-pointer text-slate-400 hover:text-[#FF007F]"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="spatial-glass prismatic-border w-80 overflow-hidden rounded-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.72)]">
              <SpatialHeader
                title="NEON-RADAR // LIVE"
                icon={
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#CCFF00] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#CCFF00]" />
                  </span>
                }
                minimized={radarMinimized}
                onToggleMinimize={() => setRadarMinimized(true)}
                onClose={() => setRadarVisible(false)}
                onPointerDown={radarDrag.handlePointerDown}
                accentClass={isSolar ? 'text-[#FF007F]' : 'text-[#00F3FF]'}
              />

              <div className="flex items-center gap-3.5 p-3.5">
                {/* Animated Pulsing Radar Sweep SVG */}
                <div className="relative h-20 w-20 shrink-0 rounded-full border border-[#00F3FF]/30 bg-[#040308]/85 p-1">
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <defs>
                      <linearGradient id="radar-beam" x1="0" y1="0" x2="1" y2="1">
                        <stop
                          offset="0%"
                          stopColor={isSolar ? '#FF007F' : '#00F3FF'}
                          stopOpacity="0.7"
                        />
                        <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="50"
                      cy="50"
                      r="44"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="28"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                    <line
                      x1="50"
                      y1="6"
                      x2="50"
                      y2="94"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                    <line
                      x1="6"
                      y1="50"
                      x2="94"
                      y2="50"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                    {/* Rotating Radar Sweep Wedge */}
                    <g className="animate-radar-spin">
                      <path
                        d="M50,50 L50,6 A44,44 0 0,1 89,30 Z"
                        fill="url(#radar-beam)"
                      />
                      <line
                        x1="50"
                        y1="50"
                        x2="50"
                        y2="6"
                        stroke={isSolar ? '#FF007F' : '#00F3FF'}
                        strokeWidth="1.5"
                      />
                    </g>
                    {/* Blip dots */}
                    <circle cx="68" cy="30" r="2.6" fill="#CCFF00" />
                    <circle cx="32" cy="64" r="2.2" fill="#00F3FF" />
                    <circle cx="50" cy="50" r="2.5" fill="#8B5CF6" />
                  </svg>
                </div>

                {/* Live Simulated Crowd & Slot Fill Meters */}
                <div className="min-w-0 flex-1 space-y-2">
                  {RADAR_TELEMETRY_METERS.map((meter, idx) => {
                    const dynamicWidth = Math.min(
                      99,
                      meter.fillPercent + (meterTick === idx ? 2 : 0),
                    );
                    const barColor =
                      meter.tone === 'lime'
                        ? 'bg-[#CCFF00]'
                        : meter.tone === 'violet'
                          ? 'bg-[#8B5CF6]'
                          : 'bg-[#00F3FF]';

                    return (
                      <button
                        key={meter.id}
                        type="button"
                        data-magnetic
                        onClick={() => onOpenRegister(meter.registrationTarget)}
                        className="block w-full cursor-pointer text-left transition-opacity hover:opacity-90"
                      >
                        <div className="flex items-center justify-between gap-2 text-[10px]">
                          <span className="truncate font-medium text-slate-200">
                            {meter.label}
                          </span>
                          <span className="font-hud font-bold text-[#CCFF00] tabular-nums">
                            {meter.statusText}
                          </span>
                        </div>
                        <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            style={{ width: `${dynamicWidth}%` }}
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* WINDOW 2: BOTTOM-RIGHT "VIBE ENGINE // OVERDRIVE SWITCH" */}
      {vibeVisible && (
        <aside
          aria-label="Vibe Engine and Overdrive Switch"
          style={{
            transform: `translate3d(${vibeDrag.offset.x}px, ${vibeDrag.offset.y}px, 0)`,
          }}
          className="fixed right-4 bottom-4 z-30"
        >
          {vibeMinimized ? (
            <div className="spatial-glass prismatic-border flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 shadow-xl">
              <Radio
                className={`h-3.5 w-3.5 ${isSolar ? 'text-[#FF007F]' : 'text-[#CCFF00]'}`}
              />
              <button
                type="button"
                data-magnetic
                onClick={() => setVibeMinimized(false)}
                className="cursor-pointer font-hud text-[10px] font-bold tracking-wider text-white"
              >
                VIBE ENGINE
              </button>
              <button
                type="button"
                data-magnetic
                onClick={() => setVibeVisible(false)}
                aria-label="Close Vibe Engine"
                className="cursor-pointer text-slate-400 hover:text-[#FF007F]"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="spatial-glass prismatic-border w-72 overflow-hidden rounded-xl border border-white/15 shadow-[0_14px_40px_rgba(0,0,0,0.72)] sm:w-80">
              <SpatialHeader
                title="VIBE ENGINE // HUD"
                icon={
                  <Radio
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isSolar ? 'text-[#FF007F]' : 'text-[#CCFF00]'
                    }`}
                  />
                }
                minimized={vibeMinimized}
                onToggleMinimize={() => setVibeMinimized(true)}
                onClose={() => setVibeVisible(false)}
                onPointerDown={vibeDrag.handlePointerDown}
                accentClass={isSolar ? 'text-[#FF007F]' : 'text-[#CCFF00]'}
              />

              <div className="p-3.5">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#040308]/80 px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="font-hud text-[10px] font-bold tracking-wider text-slate-200 uppercase">
                      {isSolar ? 'Solar Magenta-Violet' : 'Cyber Cyan-Lime'}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {audioEnabled ? 'UI Synth Audio: Active' : 'UI Synth Audio: Muted'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    {/* Animated Equalizer Bars */}
                    <div aria-hidden="true" className="flex h-5 items-end gap-1">
                      {[1, 2, 3, 4, 5].map((bar) => (
                        <span
                          key={bar}
                          className={`h-5 w-1 origin-bottom rounded-t ${
                            isSolar ? 'bg-[#FF007F]' : 'bg-[#CCFF00]'
                          } eq-active-${bar}`}
                        />
                      ))}
                    </div>

                    {/* Optional Mute / Unmute Audio Button */}
                    <button
                      type="button"
                      data-magnetic
                      onClick={handleToggleAudio}
                      aria-label={audioEnabled ? 'Mute UI synth audio' : 'Unmute UI synth audio'}
                      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                        audioEnabled
                          ? 'border-[#CCFF00]/70 bg-[#CCFF00]/15 text-[#CCFF00]'
                          : 'border-white/15 bg-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {audioEnabled ? (
                        <Volume2 className="h-3.5 w-3.5" />
                      ) : (
                        <VolumeX className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Interactive WARP MODE Toggle */}
                <button
                  type="button"
                  data-magnetic
                  onClick={handleWarpModeToggle}
                  className={`mt-2.5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 font-hud text-[11px] font-bold tracking-wider uppercase transition-all duration-200 ${
                    isSolar
                      ? 'border-[#FF007F] bg-gradient-to-r from-[#FF007F]/25 to-[#8B5CF6]/25 text-white shadow-[0_0_20px_rgba(255,0,127,0.3)] hover:brightness-110'
                      : 'border-[#00F3FF]/70 bg-gradient-to-r from-[#00F3FF]/15 to-[#CCFF00]/15 text-[#00F3FF] shadow-[0_0_20px_rgba(0,243,255,0.22)] hover:brightness-110'
                  }`}
                >
                  <Zap className="h-3.5 w-3.5 shrink-0" />
                  Warp Mode: {isSolar ? 'Solar Overdrive' : 'Cyan-Lime Matrix'}
                </button>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Restore Closed Spatial HUDs */}
      {anyClosed && (
        <div className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/15 bg-[#0A0914]/90 px-3.5 py-1.5 backdrop-blur-xl">
          {!radarVisible && (
            <button
              type="button"
              data-magnetic
              onClick={() => {
                radarDrag.resetOffset();
                setRadarVisible(true);
                setRadarMinimized(false);
              }}
              className="hidden cursor-pointer font-hud text-[10px] font-bold text-[#00F3FF] hover:underline md:inline-block"
            >
              + NEON-RADAR
            </button>
          )}
          {!vibeVisible && (
            <button
              type="button"
              data-magnetic
              onClick={() => {
                vibeDrag.resetOffset();
                setVibeVisible(true);
                setVibeMinimized(false);
              }}
              className="cursor-pointer font-hud text-[10px] font-bold text-[#CCFF00] hover:underline"
            >
              + VIBE ENGINE
            </button>
          )}
          {!holoVisible && (
            <button
              type="button"
              data-magnetic
              onClick={() => {
                holoDrag.resetOffset();
                setHoloVisible(true);
                setHoloMinimized(false);
              }}
              className="hidden cursor-pointer font-hud text-[10px] font-bold text-[#8B5CF6] hover:underline sm:inline-block"
            >
              + HOLO-PASS
            </button>
          )}
        </div>
      )}
    </>
  );
}
