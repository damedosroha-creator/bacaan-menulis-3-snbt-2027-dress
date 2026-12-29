import { ArrowRight, BookOpen, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { EXAM_DURATION_MINUTES, QUESTION_GROUPS, TOTAL_QUESTIONS } from '../data/questions';

interface CoverScreenProps {
  onStart: () => void;
  hasSavedProgress: boolean;
  answeredCount: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  fullscreenSupported: boolean;
}

export function CoverScreen({
  onStart,
  hasSavedProgress,
  answeredCount,
  isFullscreen,
  onToggleFullscreen,
  fullscreenSupported,
}: CoverScreenProps) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070B14] bg-orbital-grid text-slate-100 flex flex-col">
      {/* Subtle ambient light orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none cover-aura absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none cover-aura absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-indigo-500/15 blur-[120px]"
      />

      {/* Clean minimal top bar */}
      <header className="relative z-10 flex w-full items-center justify-between gap-8 px-6 py-5 sm:px-10">
        <span className="font-display text-base font-bold tracking-tight text-slate-100 whitespace-nowrap shrink-0">
          GACOR MISTER JONAS 3
        </span>

        {fullscreenSupported && (
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari mode layar penuh' : 'Masuk ke mode layar penuh'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700/70 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4 text-sky-400" aria-hidden="true" />
            )}
            <span>{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
          </button>
        )}
      </header>

      {/* Main centered editorial hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-10 text-center sm:px-10">
        <div className="mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-sky-300/90 uppercase">
          <span>SNBT 2027</span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span>Try Out Interaktif HOTS</span>
        </div>

        <h1 className="font-display text-[clamp(2.25rem,5vw,4.35rem)] font-extrabold leading-[1.06] tracking-tight text-white [text-wrap:balance]">
          PEMAHAMAN BACAAN DAN MENULIS
        </h1>

        <p className="font-display mt-4 bg-gradient-to-r from-sky-300 via-indigo-300 to-emerald-300 bg-clip-text text-[clamp(1.35rem,2.8vw,2.2rem)] font-bold tracking-wide text-transparent">
          GACOR MISTER JONAS 3
        </p>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg [text-wrap:balance]">
          Platform Latihan dan Try Out SNBT 2027
        </p>

        {/* Primary CTA with subtle orbiting light wave border */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <div className="wave-outline wave-outline-cta rounded-2xl p-[2px] shadow-[0_0_40px_-8px_rgba(56,189,248,0.45)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99]">
            <button
              type="button"
              onClick={onStart}
              className="group relative z-10 inline-flex min-h-[60px] items-center justify-center gap-3 rounded-[14px] bg-[#0B1221] px-10 py-4 font-display text-lg font-bold tracking-wide text-white transition-colors hover:bg-[#111B33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 whitespace-nowrap cursor-pointer"
            >
              <span>{hasSavedProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
              <ArrowRight
                className="h-5 w-5 text-sky-300 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          {hasSavedProgress && (
            <p className="text-xs text-slate-400 font-mono-tabular">
              Sesi tersimpan: {answeredCount} dari {TOTAL_QUESTIONS} soal telah dijawab
            </p>
          )}
        </div>

        {/* Clean unboxed exam blueprint strip */}
        <div className="mt-14 w-full max-w-3xl border-t border-slate-800/80 pt-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 text-center">
            <div>
              <div className="font-mono-tabular text-2xl font-bold text-white">{TOTAL_QUESTIONS}</div>
              <div className="mt-1 text-xs text-slate-400">Soal HOTS</div>
            </div>
            <div>
              <div className="font-mono-tabular text-2xl font-bold text-white">
                {QUESTION_GROUPS.length}
              </div>
              <div className="mt-1 text-xs text-slate-400">Kelompok Stimulus</div>
            </div>
            <div>
              <div className="font-mono-tabular text-2xl font-bold text-white">
                {EXAM_DURATION_MINUTES} mnt
              </div>
              <div className="mt-1 text-xs text-slate-400">Durasi Ideal</div>
            </div>
            <div>
              <div className="font-mono-tabular text-2xl font-bold text-sky-300">200–800</div>
              <div className="mt-1 text-xs text-slate-400">Estimasi Skor IRT</div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
              Pembahasan Formal & Cara Cepat
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-700">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              Narator Suara ID / EN Otomatis
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
