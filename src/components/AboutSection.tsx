import ScrollReveal from './ScrollReveal';

const FESTIVAL_METRICS = [
  { value: '₹5,00,000+', label: 'Total Prize Pool' },
  { value: '40+', label: 'Participating Colleges' },
  { value: '48 Hours', label: 'Continuous Programming' },
  { value: '5,000+', label: 'Expected Attendees' },
];

const PILLAR_HIGHLIGHTS = [
  {
    index: '01',
    title: 'Championship Esports Arenas',
    detail: 'Tournament-grade 240Hz LAN setups and live-casted collegiate brackets.',
  },
  {
    index: '02',
    title: '24-Hour AI & Web3 Nexus',
    detail: 'Overnight engineering sprint with hardware mentors and seed jury feedback.',
  },
  {
    index: '03',
    title: 'GenAI & Autonomous Robotics',
    detail: 'Guided studio labs where attendees deploy models and program micro-rovers.',
  },
  {
    index: '04',
    title: 'Midnight Sound Stages',
    detail: 'Open-air amphitheatre sets pairing live collegiate bands with electronic headliners.',
  },
];

export default function AboutSection() {
  return (
    <section id="arena" className="relative border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <p className="font-hud text-xs font-semibold tracking-[0.2em] text-[#CCFF00] uppercase">
              The Arena
            </p>
            <h2
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Where Campus Engineering Meets After-Hours Culture
            </h2>
            <p className="mt-5 max-w-[65ch] text-base leading-relaxed text-slate-300">
              NEONVERSE brings together student developers, competitive gamers, robotics builders,
              and live musicians across one unified two-day campus convergence. Build through the
              night in the Nexus Hall, compete on stage for collegiate titles, and close the
              weekend under synchronized laser monoliths.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {PILLAR_HIGHLIGHTS.map((item, idx) => (
              <ScrollReveal key={item.index} delayMs={idx * 85}>
                <div className="spatial-glass prismatic-border h-full rounded-xl border border-white/10 p-5 transition-colors duration-200 hover:border-[#00F3FF]/50">
                  <span className="font-hud text-xs font-bold text-[#00F3FF] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <ScrollReveal delayMs={160}>
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 lg:grid-cols-4 lg:gap-6">
            {FESTIVAL_METRICS.map((metric) => (
              <div key={metric.label} className="px-2">
                <div className="font-hud text-2xl font-bold text-white tabular-nums sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm text-slate-400">{metric.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
