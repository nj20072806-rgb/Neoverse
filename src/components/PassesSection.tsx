import { Check, Ticket } from 'lucide-react';
import { FESTIVAL_PASSES, type AccentTone } from '../data/festivalData';
import ScrollReveal from './ScrollReveal';
import TiltCard from './TiltCard';

interface PassesSectionProps {
  onSelectPass: (registrationLabel: string) => void;
}

const PASS_ACCENTS: Record<
  AccentTone,
  {
    border: string;
    priceColor: string;
    checkColor: string;
    ctaClass: string;
  }
> = {
  cyan: {
    border: 'border-white/12 hover:border-[#00F3FF]/70 hover:shadow-[0_0_28px_rgba(0,243,255,0.18)]',
    priceColor: 'text-[#00F3FF]',
    checkColor: 'text-[#00F3FF]',
    ctaClass:
      'border border-[#00F3FF]/60 bg-[#00F3FF]/10 text-[#00F3FF] hover:bg-[#00F3FF] hover:text-[#040308]',
  },
  lime: {
    border:
      'border-[#CCFF00]/55 shadow-[0_0_30px_rgba(204,255,0,0.14)] hover:border-[#CCFF00] hover:shadow-[0_0_36px_rgba(204,255,0,0.28)]',
    priceColor: 'text-[#CCFF00]',
    checkColor: 'text-[#CCFF00]',
    ctaClass:
      'bg-gradient-to-r from-[#CCFF00] to-[#00F3FF] text-[#040308] hover:brightness-110 shadow-[0_0_22px_rgba(204,255,0,0.3)]',
  },
  violet: {
    border:
      'border-[#8B5CF6]/45 hover:border-[#8B5CF6] hover:shadow-[0_0_32px_rgba(139,92,246,0.25)]',
    priceColor: 'text-[#C4B5FD]',
    checkColor: 'text-[#C4B5FD]',
    ctaClass:
      'border border-[#8B5CF6]/70 bg-[#8B5CF6]/15 text-white hover:bg-[#8B5CF6] hover:text-white',
  },
  magenta: {
    border:
      'border-[#FF007F]/55 hover:border-[#FF007F] hover:shadow-[0_0_32px_rgba(255,0,127,0.25)]',
    priceColor: 'text-[#FF007F]',
    checkColor: 'text-[#FF007F]',
    ctaClass:
      'bg-gradient-to-r from-[#FF007F] to-[#8B5CF6] text-white hover:brightness-110',
  },
};

export default function PassesSection({ onSelectPass }: PassesSectionProps) {
  return (
    <section id="passes" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-hud text-xs font-semibold tracking-[0.2em] text-[#CCFF00] uppercase">
              Access Tiers
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Claim Your Holographic Pass
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Instant 3D Cyber-Ticket generation upon registration. Present your campus ID and
              holographic pass QR at Sector 14 gates.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {FESTIVAL_PASSES.map((pass, idx) => {
            const style = PASS_ACCENTS[pass.accent];
            return (
              <ScrollReveal key={pass.id} delayMs={idx * 95} className="h-full">
                <TiltCard accent={pass.accent} className="h-full rounded-xl">
                  <div
                    className={`spatial-glass prismatic-border relative z-20 flex h-full flex-col rounded-xl border p-7 transition-all duration-200 ${style.border}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-white">{pass.name}</h3>
                      {pass.highlighted && (
                        <span className="border border-[#CCFF00]/55 bg-[#CCFF00]/15 px-2.5 py-0.5 font-hud text-[10px] font-bold tracking-wider text-[#CCFF00] uppercase">
                          Recommended
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{pass.tagline}</p>

                    <div className="mt-6 flex items-baseline gap-2.5 border-y border-white/10 py-5">
                      <span
                        className={`font-hud text-3xl font-extrabold tabular-nums sm:text-4xl ${style.priceColor}`}
                      >
                        {pass.price}
                      </span>
                      <span className="text-xs font-medium text-slate-400">{pass.priceNote}</span>
                    </div>

                    <ul className="mt-6 flex-1 space-y-3.5 text-sm text-slate-200">
                      {pass.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check className={`mt-0.5 h-4 w-4 shrink-0 ${style.checkColor}`} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      data-magnetic
                      onClick={() => onSelectPass(pass.registrationLabel)}
                      className={`mt-8 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-hud text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] ${style.ctaClass}`}
                    >
                      <Ticket className="h-4 w-4 shrink-0" />
                      Select {pass.name}
                    </button>
                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
