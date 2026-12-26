import { ArrowUpRight, Cpu, Gamepad2, Music, Search, Terminal, X } from 'lucide-react';
import { useState } from 'react';
import {
  EVENT_CATEGORIES,
  FESTIVAL_EVENTS,
  type AccentTone,
  type EventCategory,
  type FestivalEvent,
} from '../data/festivalData';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

interface EventsShowcaseProps {
  onRegisterEvent: (registrationLabel: string) => void;
}

const ACCENT_STYLES: Record<
  AccentTone,
  {
    hoverBorder: string;
    badgeBorder: string;
    badgeText: string;
    buttonHover: string;
    glowHex: string;
  }
> = {
  cyan: {
    hoverBorder: 'hover:border-[#00F3FF]/70 hover:shadow-[0_0_28px_rgba(0,243,255,0.18)]',
    badgeBorder: 'border-[#00F3FF]/45 bg-[#00F3FF]/10',
    badgeText: 'text-[#00F3FF]',
    buttonHover: 'hover:border-[#00F3FF] hover:bg-[#00F3FF] hover:text-[#040308]',
    glowHex: '#00F3FF',
  },
  lime: {
    hoverBorder: 'hover:border-[#CCFF00]/70 hover:shadow-[0_0_28px_rgba(204,255,0,0.16)]',
    badgeBorder: 'border-[#CCFF00]/45 bg-[#CCFF00]/10',
    badgeText: 'text-[#CCFF00]',
    buttonHover: 'hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#040308]',
    glowHex: '#CCFF00',
  },
  violet: {
    hoverBorder: 'hover:border-[#8B5CF6]/70 hover:shadow-[0_0_28px_rgba(139,92,246,0.2)]',
    badgeBorder: 'border-[#8B5CF6]/45 bg-[#8B5CF6]/15',
    badgeText: 'text-[#C4B5FD]',
    buttonHover: 'hover:border-[#8B5CF6] hover:bg-[#8B5CF6] hover:text-white',
    glowHex: '#8B5CF6',
  },
  magenta: {
    hoverBorder: 'hover:border-[#FF007F]/70 hover:shadow-[0_0_28px_rgba(255,0,127,0.18)]',
    badgeBorder: 'border-[#FF007F]/45 bg-[#FF007F]/10',
    badgeText: 'text-[#FF007F]',
    buttonHover: 'hover:border-[#FF007F] hover:bg-[#FF007F] hover:text-white',
    glowHex: '#FF007F',
  },
};

function CategoryIcon({ category }: { category: FestivalEvent['category'] }) {
  switch (category) {
    case 'Gaming':
      return <Gamepad2 className="h-3.5 w-3.5 shrink-0" />;
    case 'Hackathons':
      return <Terminal className="h-3.5 w-3.5 shrink-0" />;
    case 'Workshops':
      return <Cpu className="h-3.5 w-3.5 shrink-0" />;
    case 'Live Performances':
      return <Music className="h-3.5 w-3.5 shrink-0" />;
  }
}

function EventCardMedia({ event }: { event: FestivalEvent }) {
  const [imgFailed, setImgFailed] = useState(false);
  const accent = ACCENT_STYLES[event.accent];

  if (event.imageUrl && !imgFailed) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#070612]">
        <img
          src={event.imageUrl}
          alt={event.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0914] via-[#0A0914]/25 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[#070612]"
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 75% 25%, ${accent.glowHex}33 0%, transparent 58%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 28px 28px, 28px 28px',
        }}
      />
      <svg viewBox="0 0 320 180" className="relative h-full w-full opacity-85" fill="none">
        <defs>
          <linearGradient id={`grad-${event.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent.glowHex} stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {event.visualPattern === 'tactical' && (
          <g stroke={`url(#grad-${event.id})`} strokeWidth="1.5">
            <circle cx="160" cy="90" r="52" strokeDasharray="6 4" />
            <circle cx="160" cy="90" r="24" />
            <path d="M84 90h42M194 90h42M160 22v34M160 124v34" />
            <path d="M56 36h28v28M264 144h-28v-28" strokeOpacity="0.5" />
          </g>
        )}
        {event.visualPattern === 'pitch' && (
          <g stroke={`url(#grad-${event.id})`} strokeWidth="1.5">
            <rect x="44" y="34" width="232" height="112" rx="4" />
            <line x1="160" y1="34" x2="160" y2="146" />
            <circle cx="160" cy="90" r="26" />
            <rect x="44" y="62" width="32" height="56" />
            <rect x="244" y="62" width="32" height="56" />
          </g>
        )}
        {event.visualPattern === 'genai' && (
          <g stroke={`url(#grad-${event.id})`} strokeWidth="1.5">
            <polygon points="160,28 214,60 214,120 160,152 106,120 106,60" />
            <polygon points="160,52 192,70 192,110 160,128 128,110 128,70" strokeOpacity="0.7" />
            <circle cx="160" cy="90" r="8" fill={accent.glowHex} fillOpacity="0.45" />
            <path d="M72 90h34M214 90h34" strokeDasharray="4 4" />
          </g>
        )}
        {event.visualPattern === 'bands' && (
          <g stroke={`url(#grad-${event.id})`} strokeWidth="2" strokeLinecap="round">
            <path d="M40 90 Q 70 42, 100 90 T 160 90 T 220 90 T 280 90" />
            <path d="M40 90 Q 70 126, 100 90 T 160 90 T 220 90 T 280 90" strokeOpacity="0.45" />
            <line x1="80" y1="138" x2="240" y2="138" strokeOpacity="0.3" />
          </g>
        )}
        {(event.visualPattern === 'arena' ||
          event.visualPattern === 'nexus' ||
          event.visualPattern === 'robotics' ||
          event.visualPattern === 'edm') && (
          <g stroke={`url(#grad-${event.id})`} strokeWidth="1.5">
            <rect x="70" y="40" width="180" height="100" rx="6" />
            <circle cx="160" cy="90" r="28" />
          </g>
        )}
      </svg>
    </div>
  );
}

export default function EventsShowcase({ onRegisterEvent }: EventsShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<EventCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEvents = FESTIVAL_EVENTS.filter((event) => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      event.title.toLowerCase().includes(normalizedQuery) ||
      event.category.toLowerCase().includes(normalizedQuery) ||
      event.venue.toLowerCase().includes(normalizedQuery) ||
      event.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <section id="lineup" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-hud text-xs font-semibold tracking-[0.2em] text-[#00F3FF] uppercase">
                Event Matrix
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Competitions, Studios &amp; Stages
              </h2>
            </div>

            {/* Search Input + Filter Tabs */}
            <div className="flex flex-col gap-3 sm:items-end">
              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search events, arenas, or labs..."
                  aria-label="Search festival events"
                  className="spatial-glass w-full rounded-lg border border-white/15 py-2 pr-9 pl-10 text-sm text-white placeholder:text-slate-500 focus:border-[#00F3FF] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded p-1 text-slate-400 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div
                role="tablist"
                aria-label="Filter festival events by category"
                className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-[#0A0914]/90 p-1.5 backdrop-blur-xl"
              >
                {EVENT_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      data-magnetic
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] ${
                        isActive
                          ? 'bg-[#00F3FF] text-[#040308] shadow-[0_0_18px_rgba(0,243,255,0.4)]'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {filteredEvents.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, idx) => {
              const accent = ACCENT_STYLES[event.accent];
              return (
                <ScrollReveal key={event.id} delayMs={(idx % 3) * 75} className="h-full">
                  <TiltCard accent={event.accent} className="h-full rounded-xl">
                    <article
                      className={`group spatial-glass prismatic-border flex h-full flex-col overflow-hidden rounded-xl border border-white/12 transition-all duration-200 ${accent.hoverBorder}`}
                    >
                      <EventCardMedia event={event} />

                      <div className="relative z-20 flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-hud text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap ${accent.badgeBorder} ${accent.badgeText}`}
                          >
                            <CategoryIcon category={event.category} />
                            {event.category}
                          </span>

                          <span className="font-hud text-[11px] font-medium text-slate-300 tabular-nums">
                            {event.prizeOrTag}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-white">
                          {event.title}
                        </h3>

                        <p className="mt-1.5 font-hud text-[11px] text-slate-400 tabular-nums">
                          {event.timeLabel} · {event.venue}
                        </p>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                          {event.description}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                          <span className="text-xs font-medium text-slate-400">{event.format}</span>
                          <button
                            type="button"
                            data-magnetic
                            onClick={() => onRegisterEvent(event.registrationLabel)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/20 px-4 py-2 font-hud text-[11px] font-bold tracking-wider uppercase text-white whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] ${accent.buttonHover}`}
                          >
                            Register
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                          </button>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <div className="spatial-glass mt-10 rounded-xl border border-white/12 p-10 text-center">
            <p className="font-display text-lg font-bold text-white">
              No matching events found
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Try clearing your search query or switching back to all festival tracks.
            </p>
            <button
              type="button"
              data-magnetic
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="mt-5 cursor-pointer rounded-md border border-[#00F3FF]/60 bg-[#00F3FF]/10 px-5 py-2 font-hud text-xs font-bold text-[#00F3FF] transition-colors hover:bg-[#00F3FF] hover:text-[#040308]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
