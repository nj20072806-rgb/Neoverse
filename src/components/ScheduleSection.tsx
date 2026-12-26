import { ArrowUpRight, MapPin } from 'lucide-react';
import { useState } from 'react';
import { SCHEDULE_BY_DAY, type AccentTone } from '../data/festivalData';
import ScrollReveal from './ScrollReveal';

interface ScheduleSectionProps {
  onRegisterEvent: (registrationLabel: string) => void;
}

const NODE_COLORS: Record<AccentTone, string> = {
  cyan: 'border-[#00F3FF] bg-[#00F3FF]/30 shadow-[0_0_14px_rgba(0,243,255,0.75)]',
  lime: 'border-[#CCFF00] bg-[#CCFF00]/30 shadow-[0_0_14px_rgba(204,255,0,0.75)]',
  violet: 'border-[#8B5CF6] bg-[#8B5CF6]/35 shadow-[0_0_14px_rgba(139,92,246,0.75)]',
  magenta: 'border-[#FF007F] bg-[#FF007F]/30 shadow-[0_0_14px_rgba(255,0,127,0.75)]',
};

export default function ScheduleSection({ onRegisterEvent }: ScheduleSectionProps) {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const currentSchedule = SCHEDULE_BY_DAY[activeDay];

  return (
    <section id="timeline" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-hud text-xs font-semibold tracking-[0.2em] text-[#8B5CF6] uppercase">
                Spatial Timeline
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                48-Hour Run of Show
              </h2>
              <p className="mt-2 text-sm text-slate-400">{currentSchedule.date}</p>
            </div>

            <div
              role="tablist"
              aria-label="Select festival day"
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/10 bg-[#0A0914]/90 p-1.5 backdrop-blur-xl sm:self-auto"
            >
              {(['day1', 'day2'] as const).map((dayKey) => {
                const isSelected = activeDay === dayKey;
                return (
                  <button
                    key={dayKey}
                    type="button"
                    role="tab"
                    data-magnetic
                    aria-selected={isSelected}
                    onClick={() => setActiveDay(dayKey)}
                    className={`cursor-pointer rounded-md px-5 py-2 font-hud text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#00F3FF] to-[#CCFF00] text-[#040308] shadow-[0_0_18px_rgba(0,243,255,0.35)]'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {dayKey === 'day1' ? 'Day 1 · Dec 18' : 'Day 2 · Dec 19'}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div key={activeDay} className="relative mt-12 pl-6 sm:pl-8">
          {/* Glowing vertical laser spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[9px] w-[2px] bg-gradient-to-b from-[#00F3FF] via-[#CCFF00] to-[#8B5CF6] opacity-75 shadow-[0_0_16px_rgba(0,243,255,0.45)] sm:left-[13px]"
          />

          <div className="space-y-6">
            {currentSchedule.items.map((item, idx) => (
              <ScrollReveal key={item.id} delayMs={idx * 70}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-6 h-3 w-3 rounded-full border-2 sm:-left-8 sm:h-3.5 sm:w-3.5 ${NODE_COLORS[item.accent]}`}
                  />

                  <div className="spatial-glass prismatic-border rounded-xl border border-white/10 p-5 transition-all duration-200 hover:border-white/30 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="font-hud font-bold text-[#00F3FF] tabular-nums">
                            {item.time}
                          </span>
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                          <span className="font-medium text-slate-300">{item.category}</span>
                          <span aria-hidden="true" className="text-slate-600">
                            /
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#CCFF00]" />
                            {item.venue}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-lg font-bold text-white sm:text-xl">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>

                      {item.eventRegistrationLabel && (
                        <button
                          type="button"
                          data-magnetic
                          onClick={() => onRegisterEvent(item.eventRegistrationLabel!)}
                          className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-md border border-white/15 bg-white/5 px-3.5 py-2 font-hud text-[11px] font-bold tracking-wider uppercase text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#00F3FF]/60 hover:text-[#00F3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF]"
                        >
                          Register
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
