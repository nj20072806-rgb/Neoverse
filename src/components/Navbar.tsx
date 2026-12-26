import { Menu, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import type { AuraTheme } from '../data/festivalData';

interface NavbarProps {
  auraTheme: AuraTheme;
  onNavigateSection: (sectionId: string) => void;
  onOpenRegister: (defaultSelection?: string) => void;
}

const NAV_LINKS = [
  { label: 'Arena', href: '#arena', id: 'arena' },
  { label: 'Lineup', href: '#lineup', id: 'lineup' },
  { label: 'Arcade Zone', href: '#arcade-zone', id: 'arcade-zone' },
  { label: 'Timeline', href: '#timeline', id: 'timeline' },
  { label: 'Passes', href: '#passes', id: 'passes' },
];

export default function Navbar({
  auraTheme,
  onNavigateSection,
  onOpenRegister,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isSolar = auraTheme === 'magenta-violet';

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040308]/75 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Kinetic Syne Wordmark */}
        <a
          href="#"
          data-magnetic
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('top');
          }}
          className="font-display text-lg font-extrabold tracking-[0.12em] text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F3FF]"
          style={{
            textShadow: isSolar
              ? '0 0 20px rgba(255, 0, 127, 0.5)'
              : '0 0 20px rgba(0, 243, 255, 0.45)',
          }}
        >
          NEONVERSE
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              data-magnetic
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F3FF] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:transition-all after:duration-200 hover:after:w-full ${
                isSolar
                  ? 'hover:text-[#FF007F] after:bg-[#FF007F]'
                  : 'hover:text-[#00F3FF] after:bg-[#CCFF00]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Magnetic Claim Pass CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            data-magnetic
            onClick={() => onOpenRegister('Pass: Competitor Pass (₹299)')}
            className={`cursor-pointer rounded-md border px-4 py-2 font-hud text-xs font-bold tracking-wider whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF] ${
              isSolar
                ? 'border-[#FF007F]/75 bg-[#FF007F]/15 text-[#FF007F] hover:bg-[#FF007F] hover:text-white hover:shadow-[0_0_24px_rgba(255,0,127,0.45)]'
                : 'border-[#00F3FF]/75 bg-[#00F3FF]/12 text-[#00F3FF] hover:bg-[#CCFF00] hover:border-[#CCFF00] hover:text-[#040308] hover:shadow-[0_0_24px_rgba(204,255,0,0.45)]'
            }`}
          >
            Claim Pass
          </button>

          <button
            type="button"
            data-magnetic
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-200 transition-colors hover:border-[#00F3FF]/60 hover:text-[#00F3FF] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#070612]/95 px-4 py-4 backdrop-blur-2xl lg:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-[#00F3FF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
