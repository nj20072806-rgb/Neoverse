import { Globe, Instagram, Mail, MapPin, MessageSquare, Youtube } from 'lucide-react';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenRegister: (defaultSelection?: string) => void;
}

export default function Footer({ onNavigateSection, onOpenRegister }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#030206]/90 py-14 backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#"
              data-magnetic
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('top');
              }}
              className="font-display text-lg font-extrabold tracking-[0.12em] text-white"
              style={{ textShadow: '0 0 18px rgba(0, 243, 255, 0.4)' }}
            >
              NEONVERSE
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Annual inter-collegiate technology, esports, retro arcade, and electronic music
              festival hosted every December.
            </p>
            <div className="mt-5 space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00F3FF]" />
                <span>
                  Nexus Innovation Complex &amp; Main Amphitheatre, Sector 14 University Campus,
                  Bengaluru 560064
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#CCFF00]" />
                <a
                  href="mailto:hello@neonversefest.edu"
                  data-magnetic
                  className="transition-colors hover:text-[#00F3FF]"
                >
                  hello@neonversefest.edu
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-hud text-xs font-bold tracking-[0.16em] text-slate-200 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {[
                { label: 'Arena', id: 'arena' },
                { label: 'Lineup', id: 'lineup' },
                { label: 'Arcade Zone', id: 'arcade-zone' },
                { label: 'Timeline', id: 'timeline' },
                { label: 'Passes', id: 'passes' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    data-magnetic
                    onClick={() => onNavigateSection(item.id)}
                    className="cursor-pointer transition-colors hover:text-[#00F3FF]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  data-magnetic
                  onClick={() => onOpenRegister('Pass: Explorer Pass (Free)')}
                  className="cursor-pointer text-left transition-colors hover:text-[#CCFF00]"
                >
                  Claim Free Explorer Pass
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-hud text-xs font-bold tracking-[0.16em] text-slate-200 uppercase">
              Connect
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Follow bracket drops, hackathon tracks, retro arcade high scores, and artist
              announcements across campus channels.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { icon: Instagram, label: 'NEONVERSE Instagram', target: 'lineup' },
                { icon: MessageSquare, label: 'NEONVERSE Discord', target: 'arcade-zone' },
                { icon: Youtube, label: 'NEONVERSE Stage Stream', target: 'passes' },
                { icon: Globe, label: 'NEONVERSE Arena Portal', target: 'arena' },
              ].map(({ icon: Icon, label, target }) => (
                <button
                  key={label}
                  type="button"
                  data-magnetic
                  onClick={() => onNavigateSection(target)}
                  aria-label={label}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00F3FF]/70 hover:text-[#00F3FF]"
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© 2026 NEONVERSE Student Organizing Committee. All rights reserved.</p>
          <p>Dec 18–19, 2026 · Sector 14 University Campus</p>
        </div>
      </div>
    </footer>
  );
}
