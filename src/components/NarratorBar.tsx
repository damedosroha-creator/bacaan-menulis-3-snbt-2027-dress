import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  narrator: SpeechNarratorState;
  id: string;
  text: string;
  label?: string;
  compact?: boolean;
  langOverride?: 'id-ID' | 'en-US';
}

export function NarratorBar({
  narrator,
  id,
  text,
  label = 'Narator Suara',
  compact = false,
  langOverride,
}: NarratorBarProps) {
  const isCurrent = narrator.activeId === id;
  const isPlaying = isCurrent && narrator.status === 'playing';
  const isPaused = isCurrent && narrator.status === 'paused';

  if (!narrator.supported) {
    return (
      <span className="text-xs text-slate-500">
        Narator suara tidak didukung browser ini
      </span>
    );
  }

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 ${
        compact ? '' : 'rounded-xl border border-slate-700/70 bg-slate-900/70 px-2.5 py-1.5'
      }`}
      role="group"
      aria-label={`Kontrol ${label}`}
    >
      {!compact && (
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 whitespace-nowrap shrink-0">
          <Volume2 className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          {label}
          {isCurrent && narrator.activeLang && (
            <span className="text-slate-400">
              · {narrator.activeLang === 'en-US' ? 'EN' : 'ID'}
            </span>
          )}
        </span>
      )}

      {!isPlaying && !isPaused && (
        <button
          type="button"
          onClick={() => narrator.play(text, id, langOverride)}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-sky-500/15 px-2.5 py-1.5 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Putar Narasi
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={narrator.pause}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          Jeda
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={narrator.resume}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          Lanjutkan
        </button>
      )}

      {(isPlaying || isPaused) && (
        <button
          type="button"
          onClick={narrator.stop}
          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:bg-rose-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Square className="h-3.5 w-3.5" aria-hidden="true" />
          Hentikan
        </button>
      )}
    </div>
  );
}
