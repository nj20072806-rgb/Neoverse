import { Check, CheckCircle2, Copy, Download, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { REGISTRATION_OPTIONS } from '../data/festivalData';
import TiltCard from './TiltCard';

interface RegistrationModalProps {
  isOpen: boolean;
  defaultSelection: string;
  onClose: () => void;
}

interface GeneratedTicket {
  ticketId: string;
  name: string;
  college: string;
  email: string;
  selection: string;
  issuedAt: string;
}

function generateTicketId(name: string): string {
  const cleanPrefix = name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 2)
    .padEnd(2, 'X');
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `NV26-${cleanPrefix}${randomCode}`;
}

// Deterministic QR-style matrix SVG derived from ticketId
function TicketQrSvg({ seed }: { seed: string }) {
  const size = 9;
  const cells: { x: number; y: number }[] = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const isCorner =
        (row < 3 && col < 3) ||
        (row < 3 && col >= size - 3) ||
        (row >= size - 3 && col < 3);
      const charCode = seed.charCodeAt((row * size + col) % seed.length);
      if (isCorner || (charCode + row * 7 + col * 13) % 2 === 0) {
        cells.push({ x: col * 10 + 5, y: row * 10 + 5 });
      }
    }
  }

  return (
    <svg viewBox="0 0 100 100" className="h-20 w-20" aria-label="Unique ticket QR pattern">
      <rect width="100" height="100" rx="6" fill="#040308" />
      {cells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.x}
          y={cell.y}
          width="8"
          height="8"
          rx="1.2"
          fill={idx % 5 === 0 ? '#CCFF00' : '#00F3FF'}
        />
      ))}
    </svg>
  );
}

function downloadTicketPng(ticket: GeneratedTicket) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 520;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep cosmic obsidian background
  ctx.fillStyle = '#040308';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle aurora gradients
  const grad1 = ctx.createRadialGradient(180, 120, 20, 180, 120, 380);
  grad1.addColorStop(0, 'rgba(0, 243, 255, 0.25)');
  grad1.addColorStop(1, 'rgba(4, 3, 8, 0)');
  ctx.fillStyle = grad1;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const grad2 = ctx.createRadialGradient(800, 400, 20, 800, 400, 360);
  grad2.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
  grad2.addColorStop(1, 'rgba(4, 3, 8, 0)');
  ctx.fillStyle = grad2;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer prismatic border
  const borderGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  borderGrad.addColorStop(0, '#00F3FF');
  borderGrad.addColorStop(0.5, '#CCFF00');
  borderGrad.addColorStop(1, '#8B5CF6');
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('NEONVERSE 2026', 64, 96);

  ctx.fillStyle = '#CCFF00';
  ctx.font = 'bold 26px monospace';
  ctx.fillText(ticket.ticketId, 680, 94);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(64, 126);
  ctx.lineTo(896, 126);
  ctx.stroke();

  // Fields
  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('ATTENDEE', 64, 178);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(ticket.name, 64, 214);

  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('INSTITUTION', 64, 272);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '22px sans-serif';
  ctx.fillText(ticket.college, 64, 306);

  ctx.fillStyle = '#94A3B8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('REGISTERED TRACK', 64, 366);
  ctx.fillStyle = '#00F3FF';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(ticket.selection, 64, 400);

  // QR Matrix Box
  ctx.fillStyle = '#0B0A16';
  ctx.fillRect(704, 170, 180, 180);
  ctx.strokeStyle = '#00F3FF';
  ctx.lineWidth = 2;
  ctx.strokeRect(704, 170, 180, 180);

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const code = ticket.ticketId.charCodeAt((r * 9 + c) % ticket.ticketId.length);
      const isCorner = (r < 3 && c < 3) || (r < 3 && c >= 6) || (r >= 6 && c < 3);
      if (isCorner || (code + r * 7 + c * 13) % 2 === 0) {
        ctx.fillStyle = (r + c) % 4 === 0 ? '#CCFF00' : '#00F3FF';
        ctx.fillRect(718 + c * 17, 184 + r * 17, 13, 13);
      }
    }
  }

  ctx.fillStyle = '#94A3B8';
  ctx.font = '14px monospace';
  ctx.fillText('DEC 18–19 · SECTOR 14 ARENA', 64, 464);
  ctx.fillText(`ISSUED ${ticket.issuedAt}`, 704, 384);

  const link = document.createElement('a');
  link.download = `NEONVERSE-${ticket.ticketId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function RegistrationModal({
  isOpen,
  defaultSelection,
  onClose,
}: RegistrationModalProps) {
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [email, setEmail] = useState('');
  const [selection, setSelection] = useState(defaultSelection);
  const [errorMessage, setErrorMessage] = useState('');
  const [ticket, setTicket] = useState<GeneratedTicket | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelection(defaultSelection || REGISTRATION_OPTIONS.passes[1]);
      setErrorMessage('');
      setTicket(null);
      setCopiedId(false);
    }
  }, [isOpen, defaultSelection]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedCollege = college.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (trimmedCollege.length < 2) {
      setErrorMessage('Please enter your college or university name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setErrorMessage('');
    setCopiedId(false);
    setTicket({
      ticketId: generateTicketId(trimmedName),
      name: trimmedName,
      college: trimmedCollege,
      email: trimmedEmail,
      selection,
      issuedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
  };

  const handleCopyTicketId = async () => {
    if (!ticket) return;
    try {
      await navigator.clipboard.writeText(ticket.ticketId);
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2200);
    } catch {
      setCopiedId(true);
      window.setTimeout(() => setCopiedId(false), 2200);
    }
  };

  const handleReset = () => {
    setTicket(null);
    setName('');
    setCollege('');
    setEmail('');
    setErrorMessage('');
    setCopiedId(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="registration-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#020106]/85 backdrop-blur-md"
      />

      <div className="spatial-glass prismatic-border relative z-10 w-full max-w-lg overflow-hidden rounded-xl border border-[#00F3FF]/45 shadow-[0_0_56px_rgba(0,243,255,0.22)]">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#00F3FF] via-[#CCFF00] to-[#8B5CF6]"
        />

        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="font-hud text-[10px] font-bold tracking-[0.2em] text-[#CCFF00] uppercase">
              {ticket ? 'Access Granted' : 'NEONVERSE Registration'}
            </p>
            <h2
              id="registration-modal-title"
              className="mt-1 font-display text-xl font-extrabold text-white"
            >
              {ticket ? '3D Holographic Cyber-Ticket' : 'Claim Your Pass'}
            </h2>
          </div>

          <button
            type="button"
            data-magnetic
            onClick={onClose}
            aria-label="Close registration modal"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-slate-300 transition-colors hover:border-[#FF007F] hover:text-[#FF007F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {!ticket ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 px-6 py-6">
            <div>
              <label
                htmlFor="reg-name"
                className="block text-xs font-semibold tracking-wide text-slate-300"
              >
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Mehta"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#040308]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F3FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-college"
                className="block text-xs font-semibold tracking-wide text-slate-300"
              >
                College / University
              </label>
              <input
                id="reg-college"
                type="text"
                required
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="Institute of Technology, Sector 14"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#040308]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F3FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-email"
                className="block text-xs font-semibold tracking-wide text-slate-300"
              >
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav.mehta@campus.edu"
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#040308]/90 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00F3FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="reg-selection"
                className="block text-xs font-semibold tracking-wide text-slate-300"
              >
                Event or Pass Tier
              </label>
              <select
                id="reg-selection"
                value={selection}
                onChange={(e) => setSelection(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-white/15 bg-[#040308] px-3.5 py-2.5 text-sm text-white focus:border-[#00F3FF] focus:outline-none"
              >
                <optgroup label="Festival Passes" className="bg-[#0A0914] text-slate-200">
                  {REGISTRATION_OPTIONS.passes.map((passOption) => (
                    <option key={passOption} value={passOption}>
                      {passOption}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Individual Events" className="bg-[#0A0914] text-slate-200">
                  {REGISTRATION_OPTIONS.events.map((eventOption) => (
                    <option key={eventOption} value={eventOption}>
                      {eventOption}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="rounded-md border border-[#FF007F]/50 bg-[#FF007F]/10 px-3 py-2 text-xs font-medium text-[#FF6BB5]"
              >
                {errorMessage}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                data-magnetic
                onClick={onClose}
                className="cursor-pointer rounded-md border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                data-magnetic
                className="cursor-pointer rounded-md bg-gradient-to-r from-[#00F3FF] to-[#CCFF00] px-6 py-2.5 font-hud text-xs font-bold tracking-wider text-[#040308] uppercase transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_24px_rgba(0,243,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F3FF]"
              >
                Generate Cyber-Ticket
              </button>
            </div>
          </form>
        ) : (
          <div className="px-6 py-6">
            <div className="flex items-center gap-3 rounded-lg border border-[#CCFF00]/45 bg-[#CCFF00]/10 px-4 py-3 text-sm text-[#CCFF00]">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <div>
                <p className="font-hud text-[11px] font-bold tracking-wider uppercase">
                  Access Granted · Holographic Pass Ready
                </p>
                <p className="text-xs text-slate-200">
                  Issued for {ticket.email}. Tilt card to inspect holographic foil.
                </p>
              </div>
            </div>

            {/* Interactive 3D Tilting Holographic Cyber-Ticket */}
            <div className="mt-5">
              <TiltCard accent="cyan" className="rounded-xl">
                <div className="holo-foil prismatic-border relative overflow-hidden rounded-xl border border-[#8B5CF6]/65 bg-[#070612] shadow-[0_0_36px_rgba(139,92,246,0.28)]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-gradient-to-r from-[#00F3FF]/15 via-[#CCFF00]/10 to-[#8B5CF6]/20 px-5 py-3">
                    <span className="font-display text-sm font-extrabold tracking-[0.14em] text-white">
                      NEONVERSE 2026
                    </span>

                    <button
                      type="button"
                      data-magnetic
                      onClick={handleCopyTicketId}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#00F3FF]/50 bg-[#040308]/80 px-2.5 py-1 font-hud text-[11px] font-bold text-[#00F3FF] tabular-nums transition-colors hover:bg-[#00F3FF] hover:text-[#040308]"
                    >
                      <span>{ticket.ticketId}</span>
                      {copiedId ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2.5 text-sm">
                      <div>
                        <p className="font-hud text-[10px] tracking-wider text-slate-400 uppercase">
                          Attendee
                        </p>
                        <p className="font-semibold text-white">{ticket.name}</p>
                      </div>
                      <div>
                        <p className="font-hud text-[10px] tracking-wider text-slate-400 uppercase">
                          Institution
                        </p>
                        <p className="text-slate-300">{ticket.college}</p>
                      </div>
                      <div>
                        <p className="font-hud text-[10px] tracking-wider text-slate-400 uppercase">
                          Registered Track
                        </p>
                        <p className="font-medium text-[#CCFF00]">{ticket.selection}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-lg border border-white/15 bg-[#040308] p-2.5 shrink-0">
                      <TicketQrSvg seed={ticket.ticketId} />
                      <span className="mt-1.5 font-hud text-[9.5px] text-slate-400 tabular-nums">
                        ISSUED {ticket.issuedAt}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-white/10 bg-[#040308]/60 px-5 py-2.5">
                    <svg
                      viewBox="0 0 280 28"
                      className="h-6 w-full"
                      aria-label="Scannable pass barcode"
                      preserveAspectRatio="none"
                    >
                      {Array.from({ length: 46 }, (_, i) => {
                        const code = ticket.ticketId.charCodeAt(i % ticket.ticketId.length);
                        const w = ((code + i) % 3) + 1.5;
                        const x = i * 6 + 2;
                        return (
                          <rect
                            key={i}
                            x={x}
                            y={2}
                            width={w}
                            height={24}
                            fill={i % 7 === 0 ? '#CCFF00' : '#00F3FF'}
                            opacity={0.85}
                          />
                        );
                      })}
                    </svg>
                  </div>

                  <div className="flex items-center justify-between border-t border-dashed border-white/15 px-5 py-2.5 font-hud text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#00F3FF]" />
                      Verified Campus Entry
                    </span>
                    <span>Dec 18–19 · Sector 14</span>
                  </div>
                </div>
              </TiltCard>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                data-magnetic
                onClick={handleReset}
                className="cursor-pointer rounded-md border border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-300 transition-colors hover:border-[#00F3FF]/60 hover:text-[#00F3FF]"
              >
                Register Another
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  data-magnetic
                  onClick={() => downloadTicketPng(ticket)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#CCFF00]/60 bg-[#CCFF00]/15 px-4 py-2.5 font-hud text-[11px] font-bold text-[#CCFF00] transition-colors hover:bg-[#CCFF00] hover:text-[#040308]"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  Download PNG
                </button>
                <button
                  type="button"
                  data-magnetic
                  onClick={onClose}
                  className="cursor-pointer rounded-md bg-[#00F3FF] px-5 py-2.5 font-hud text-[11px] font-bold text-[#040308] transition-all hover:brightness-110"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
