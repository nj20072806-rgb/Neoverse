import { ArrowLeft, ArrowRight, Crosshair, RotateCcw, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { synthAudio } from '../utils/synthAudio';

interface NeonBlasterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Bullet {
  x: number;
  y: number;
  vy: number;
  fromPlayer: boolean;
}

interface Invader {
  x: number;
  y: number;
  w: number;
  h: number;
  alive: boolean;
  row: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const CANVAS_W = 480;
const CANVAS_H = 340;

function createInvaderWave(wave: number): Invader[] {
  const invaders: Invader[] = [];
  const rows = 3;
  const cols = 8;
  const w = 26;
  const h = 18;
  const gapX = 18;
  const gapY = 16;
  const startX = 48;
  const startY = 34 + Math.min(24, (wave - 1) * 8);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      invaders.push({
        x: startX + c * (w + gapX),
        y: startY + r * (h + gapY),
        w,
        h,
        alive: true,
        row: r,
      });
    }
  }
  return invaders;
}

export default function NeonBlasterModal({ isOpen, onClose }: NeonBlasterModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(1250);
  const [lives, setLives] = useState(3);
  const [wave, setWave] = useState(1);
  const [gameOver, setGameOver] = useState(false);

  // Input flags stored in refs for 60fps loop without re-renders
  const keysRef = useRef<{ left: boolean; right: boolean; fire: boolean }>({
    left: false,
    right: false,
    fire: false,
  });

  const gameStateRef = useRef({
    playerX: CANVAS_W / 2 - 18,
    playerW: 36,
    playerH: 14,
    bullets: [] as Bullet[],
    invaders: createInvaderWave(1),
    sparks: [] as Spark[],
    invaderDir: 1,
    invaderSpeed: 0.72,
    fireCooldown: 0,
    enemyFireTimer: 0,
    score: 0,
    lives: 3,
    wave: 1,
    gameOver: false,
  });

  const resetGame = useCallback(() => {
    synthAudio.playCoinInsert();
    gameStateRef.current = {
      playerX: CANVAS_W / 2 - 18,
      playerW: 36,
      playerH: 14,
      bullets: [],
      invaders: createInvaderWave(1),
      sparks: [],
      invaderDir: 1,
      invaderSpeed: 0.72,
      fireCooldown: 0,
      enemyFireTimer: 0,
      score: 0,
      lives: 3,
      wave: 1,
      gameOver: false,
    };
    setScore(0);
    setLives(3);
    setWave(1);
    setGameOver(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    resetGame();
  }, [isOpen, resetGame]);

  // Keyboard bindings
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        keysRef.current.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        keysRef.current.right = true;
      }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        keysRef.current.fire = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        keysRef.current.fire = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      keysRef.current = { left: false, right: false, fire: false };
    };
  }, [isOpen, onClose]);

  // Main 60fps arcade canvas loop
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const spawnSparks = (x: number, y: number, color: string) => {
      for (let i = 0; i < 8; i++) {
        gameStateRef.current.sparks.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 4,
          vy: (Math.random() - 0.5) * 4,
          life: 16,
          color,
        });
      }
    };

    const step = () => {
      const state = gameStateRef.current;
      const keys = keysRef.current;

      ctx.fillStyle = '#040308';
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Subtle pixel starfield grid background
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_W; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, CANVAS_H);
        ctx.stroke();
      }
      for (let y = 0; y < CANVAS_H; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(CANVAS_W, y);
        ctx.stroke();
      }

      if (!state.gameOver) {
        // Player movement
        if (keys.left) state.playerX -= 4.4;
        if (keys.right) state.playerX += 4.4;
        state.playerX = Math.max(12, Math.min(CANVAS_W - state.playerW - 12, state.playerX));

        // Player firing
        if (state.fireCooldown > 0) state.fireCooldown--;
        if (keys.fire && state.fireCooldown === 0) {
          state.bullets.push({
            x: state.playerX + state.playerW / 2 - 2,
            y: CANVAS_H - 36,
            vy: -6.4,
            fromPlayer: true,
          });
          state.fireCooldown = 14;
          synthAudio.playArcadeLaser();
        }

        // Move invaders horizontally & bounce on walls
        let hitEdge = false;
        const aliveInvaders = state.invaders.filter((inv) => inv.alive);
        for (const inv of aliveInvaders) {
          inv.x += state.invaderDir * state.invaderSpeed;
          if (inv.x <= 14 || inv.x + inv.w >= CANVAS_W - 14) {
            hitEdge = true;
          }
        }
        if (hitEdge) {
          state.invaderDir *= -1;
          for (const inv of aliveInvaders) {
            inv.y += 12;
            if (inv.y + inv.h >= CANVAS_H - 34) {
              state.gameOver = true;
              setGameOver(true);
            }
          }
        }

        // Enemy periodic plasma shot
        state.enemyFireTimer++;
        if (state.enemyFireTimer > Math.max(26, 58 - state.wave * 5) && aliveInvaders.length > 0) {
          state.enemyFireTimer = 0;
          const shooter = aliveInvaders[Math.floor(Math.random() * aliveInvaders.length)];
          state.bullets.push({
            x: shooter.x + shooter.w / 2 - 2,
            y: shooter.y + shooter.h + 2,
            vy: 3.4 + state.wave * 0.25,
            fromPlayer: false,
          });
        }

        // Update bullets & collisions
        const nextBullets: Bullet[] = [];
        for (const b of state.bullets) {
          b.y += b.vy;
          if (b.y < -10 || b.y > CANVAS_H + 10) continue;

          if (b.fromPlayer) {
            let hitInvader = false;
            for (const inv of state.invaders) {
              if (
                inv.alive &&
                b.x < inv.x + inv.w &&
                b.x + 4 > inv.x &&
                b.y < inv.y + inv.h &&
                b.y + 10 > inv.y
              ) {
                inv.alive = false;
                hitInvader = true;
                state.score += (3 - inv.row) * 50 + 50;
                setScore(state.score);
                setHighScore((prev) => Math.max(prev, state.score));
                const color =
                  inv.row === 0 ? '#FF007F' : inv.row === 1 ? '#CCFF00' : '#00F3FF';
                spawnSparks(inv.x + inv.w / 2, inv.y + inv.h / 2, color);
                synthAudio.playArcadeHit();
                break;
              }
            }
            if (!hitInvader) nextBullets.push(b);
          } else {
            const px = state.playerX;
            const py = CANVAS_H - 28;
            if (
              b.x < px + state.playerW &&
              b.x + 4 > px &&
              b.y + 8 > py &&
              b.y < py + state.playerH
            ) {
              state.lives -= 1;
              setLives(state.lives);
              spawnSparks(px + state.playerW / 2, py, '#FF007F');
              synthAudio.playArcadeHit();
              if (state.lives <= 0) {
                state.gameOver = true;
                setGameOver(true);
              }
            } else {
              nextBullets.push(b);
            }
          }
        }
        state.bullets = nextBullets;

        // Check wave clear
        if (state.invaders.every((inv) => !inv.alive)) {
          state.wave += 1;
          state.invaderSpeed = Math.min(2.1, 0.72 + (state.wave - 1) * 0.22);
          state.invaders = createInvaderWave(state.wave);
          state.bullets = [];
          setWave(state.wave);
          synthAudio.playCoinInsert();
        }
      }

      // Draw pixel invaders
      for (const inv of state.invaders) {
        if (!inv.alive) continue;
        const color = inv.row === 0 ? '#FF007F' : inv.row === 1 ? '#CCFF00' : '#00F3FF';
        ctx.fillStyle = color;
        // Pixel invader silhouette blocks
        ctx.fillRect(inv.x + 4, inv.y, inv.w - 8, 4);
        ctx.fillRect(inv.x + 2, inv.y + 4, inv.w - 4, 6);
        ctx.fillRect(inv.x, inv.y + 10, inv.w, 4);
        ctx.fillRect(inv.x + 2, inv.y + 14, 5, 4);
        ctx.fillRect(inv.x + inv.w - 7, inv.y + 14, 5, 4);
        // Eyes
        ctx.fillStyle = '#040308';
        ctx.fillRect(inv.x + 7, inv.y + 6, 3, 3);
        ctx.fillRect(inv.x + inv.w - 10, inv.y + 6, 3, 3);
      }

      // Draw player cyber-ship
      const px = state.playerX;
      const py = CANVAS_H - 28;
      ctx.fillStyle = '#00F3FF';
      ctx.fillRect(px, py + 6, state.playerW, 8);
      ctx.fillStyle = '#CCFF00';
      ctx.fillRect(px + 10, py + 2, state.playerW - 20, 4);
      ctx.fillRect(px + state.playerW / 2 - 2, py - 3, 4, 5);

      // Draw bullets
      for (const b of state.bullets) {
        ctx.fillStyle = b.fromPlayer ? '#CCFF00' : '#FF007F';
        ctx.fillRect(b.x, b.y, 4, 10);
      }

      // Update & draw sparks
      const nextSparks: Spark[] = [];
      for (const s of state.sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 1;
        if (s.life > 0) {
          ctx.fillStyle = s.color;
          ctx.fillRect(s.x, s.y, 3, 3);
          nextSparks.push(s);
        }
      }
      state.sparks = nextSparks;

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="neon-blaster-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-[#020106]/88 backdrop-blur-md"
      />

      <div className="pixel-box-cyan relative z-10 w-full max-w-xl bg-[#070414] p-4 sm:p-6">
        <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-45" />

        {/* Cabinet Header */}
        <div className="relative flex items-center justify-between gap-3 border-b border-white/15 pb-3">
          <div>
            <p className="font-pixel text-[9px] text-[#CCFF00]">ARCADE CABINET 01</p>
            <h2
              id="neon-blaster-title"
              className="mt-1 font-pixel text-xs text-[#00F3FF] sm:text-sm"
            >
              NEON-BLASTER // 8-BIT
            </h2>
          </div>

          <button
            type="button"
            data-magnetic
            onClick={onClose}
            aria-label="Exit arcade cabinet"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 bg-[#040308] text-slate-300 transition-colors hover:border-[#FF007F] hover:text-[#FF007F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Score / Wave / Lives HUD */}
        <div className="relative mt-3 grid grid-cols-4 gap-2 bg-[#040308] px-3 py-2 font-pixel text-[9px] sm:text-[10px]">
          <div>
            <span className="block text-slate-400">SCORE</span>
            <span className="mt-1 block text-[#CCFF00] tabular-nums">{score}</span>
          </div>
          <div>
            <span className="block text-slate-400">HIGH</span>
            <span className="mt-1 block text-[#00F3FF] tabular-nums">{highScore}</span>
          </div>
          <div>
            <span className="block text-slate-400">WAVE</span>
            <span className="mt-1 block text-[#8B5CF6] tabular-nums">
              {String(wave).padStart(2, '0')}
            </span>
          </div>
          <div>
            <span className="block text-slate-400">LIVES</span>
            <span className="mt-1 block text-[#FF007F] tabular-nums">{lives}</span>
          </div>
        </div>

        {/* Playable HTML5 Canvas Screen */}
        <div className="relative mt-3 overflow-hidden border-2 border-[#00F3FF]/50 bg-[#040308]">
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            className="block aspect-[480/340] w-full"
          />

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#040308]/88 p-6 text-center backdrop-blur-sm">
              <p className="font-pixel text-base text-[#FF007F] sm:text-lg">GAME OVER</p>
              <p className="mt-3 font-pixel text-[10px] text-[#CCFF00] tabular-nums">
                FINAL SCORE: {score} PTS
              </p>
              <button
                type="button"
                data-magnetic
                onClick={resetGame}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 border-2 border-[#00F3FF] bg-[#00F3FF]/15 px-5 py-3 font-pixel text-[10px] text-[#00F3FF] transition-colors hover:bg-[#00F3FF] hover:text-[#040308]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                INSERT COIN · RESTART
              </button>
            </div>
          )}
        </div>

        {/* On-Screen Touch & Mouse Controls + Keyboard Hint */}
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onPointerDown={() => (keysRef.current.left = true)}
              onPointerUp={() => (keysRef.current.left = false)}
              onPointerLeave={() => (keysRef.current.left = false)}
              aria-label="Move ship left"
              className="inline-flex h-11 w-14 cursor-pointer items-center justify-center border border-[#00F3FF]/50 bg-[#040308] text-[#00F3FF] select-none active:bg-[#00F3FF] active:text-[#040308]"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onPointerDown={() => (keysRef.current.right = true)}
              onPointerUp={() => (keysRef.current.right = false)}
              onPointerLeave={() => (keysRef.current.right = false)}
              aria-label="Move ship right"
              className="inline-flex h-11 w-14 cursor-pointer items-center justify-center border border-[#00F3FF]/50 bg-[#040308] text-[#00F3FF] select-none active:bg-[#00F3FF] active:text-[#040308]"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>

          <p className="hidden font-hud text-[10px] text-slate-400 sm:block">
            KEYS: A / D or ARROWS · SPACE TO FIRE
          </p>

          <button
            type="button"
            onPointerDown={() => (keysRef.current.fire = true)}
            onPointerUp={() => (keysRef.current.fire = false)}
            onPointerLeave={() => (keysRef.current.fire = false)}
            className="inline-flex h-11 cursor-pointer items-center gap-2 border border-[#FF007F] bg-[#FF007F]/20 px-5 font-pixel text-[10px] text-[#FF007F] select-none active:bg-[#FF007F] active:text-white"
          >
            <Crosshair className="h-4 w-4" />
            FIRE
          </button>
        </div>
      </div>
    </div>
  );
}
