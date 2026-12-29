import { BookOpenCheck, Check, Flag, Hash } from 'lucide-react';
import { QuestionItem } from '../types/exam';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { GlowingFrame } from './GlowingFrame';
import { NarratorBar } from './NarratorBar';

interface QuestionCardProps {
  question: QuestionItem;
  selectedAnswer: string;
  isFlagged: boolean;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  narrator: SpeechNarratorState;
}

function buildQuestionNarrationText(question: QuestionItem): string {
  const orderedText = question.orderedItems
    ? question.orderedItems.map((item) => `Kalimat ${item.number}. ${item.text}`).join(' ') + ' '
    : '';
  const optionsText = question.options
    ? question.options.map((opt) => `Pilihan ${opt.key}. ${opt.text}`).join(' ')
    : question.promptNote ?? '';
  return `Soal nomor ${question.number}. ${orderedText}${question.prompt}. ${optionsText}`;
}

export function QuestionCard({
  question,
  selectedAnswer,
  isFlagged,
  onSelectAnswer,
  onToggleFlag,
  onOpenExplanation,
  narrator,
}: QuestionCardProps) {
  const hasAnswer = selectedAnswer.trim().length > 0;
  const narrationText = buildQuestionNarrationText(question);

  return (
    <GlowingFrame
      variant="question"
      innerClassName="p-5 sm:p-6"
      testId={`question-card-${question.number}`}
    >
      {/* Question Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="font-mono-tabular text-sm font-bold text-white">
            Soal {String(question.number).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="text-xs text-slate-400">
            {question.type === 'numeric' ? 'Isian Singkat Angka' : 'Pilihan Ganda'}
          </span>
          <span aria-hidden="true" className="text-slate-600">
            ·
          </span>
          <span className="text-xs text-sky-300/90">{question.competency}</span>
        </div>

        <button
          type="button"
          onClick={() => onToggleFlag(question.id)}
          aria-pressed={isFlagged}
          aria-label={
            isFlagged
              ? `Hapus tanda ragu soal ${question.number}`
              : `Tandai ragu soal ${question.number}`
          }
          className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 whitespace-nowrap shrink-0 cursor-pointer ${
            isFlagged
              ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
              : 'border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-amber-400/40 hover:text-amber-200'
          }`}
        >
          <Flag className="h-3.5 w-3.5" aria-hidden="true" />
          {isFlagged ? 'Ditandai Ragu' : 'Tandai Ragu'}
        </button>
      </div>

      {/* Standalone Ordered Items (mirroring PDF Soal 20) */}
      {question.orderedItems && question.orderedItems.length > 0 && (
        <div className="mb-5 rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:p-5">
          <p className="mb-3 text-xs font-semibold tracking-wide text-slate-300">
            Perhatikan kalimat berikut.
          </p>
          <ol className="space-y-3 text-[15px] leading-relaxed text-slate-200">
            {question.orderedItems.map((item) => (
              <li key={item.number} className="flex gap-3">
                <span className="mt-0.5 font-mono-tabular text-sm font-bold text-sky-400 shrink-0">
                  {item.number}.
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Question Prompt */}
      <div className="mb-5 whitespace-pre-line text-[15px] font-medium leading-[1.7] text-slate-100 sm:text-[16px]">
        {question.prompt}
      </div>

      {/* Options or Numeric Fill-In */}
      {question.type === 'mcq' && question.options ? (
        <fieldset className="space-y-2.5">
          <legend className="sr-only">Pilihan jawaban untuk soal nomor {question.number}</legend>
          {question.options.map((opt) => {
            const isSelected = selectedAnswer.toUpperCase() === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`Pilihan ${opt.key}: ${opt.text}`}
                onClick={() => onSelectAnswer(question.id, opt.key)}
                className={`group flex w-full min-h-[48px] items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-[14.5px] leading-relaxed transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 cursor-pointer ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/15 text-white shadow-[0_0_20px_-8px_rgba(56,189,248,0.55)]'
                    : 'border-slate-800 bg-slate-900/50 text-slate-200 hover:border-slate-600 hover:bg-slate-800/60'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono-tabular text-xs font-bold transition-colors ${
                    isSelected
                      ? 'border-sky-300 bg-sky-400 text-slate-950'
                      : 'border-slate-700 bg-slate-950/70 text-slate-300 group-hover:border-sky-400/50 group-hover:text-sky-200'
                  }`}
                >
                  {isSelected ? <Check className="h-4 w-4 stroke-[2.75]" aria-hidden="true" /> : opt.key}
                </span>
                <span className="flex-1 pt-0.5">{opt.text}</span>
              </button>
            );
          })}
        </fieldset>
      ) : (
        <div className="rounded-xl border border-slate-800 bg-slate-950/55 p-4 sm:p-5">
          <label
            htmlFor={`numeric-input-${question.id}`}
            className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-200"
          >
            <Hash className="h-4 w-4 text-sky-400" aria-hidden="true" />
            Masukkan nomor kalimat (angka)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <input
              id={`numeric-input-${question.id}`}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={3}
              value={selectedAnswer}
              onChange={(e) => {
                const digitsOnly = e.target.value.replace(/[^0-9]/g, '');
                onSelectAnswer(question.id, digitsOnly);
              }}
              placeholder="Contoh: 5"
              className="h-12 w-36 rounded-xl border border-slate-700 bg-slate-900 px-4 font-mono-tabular text-lg font-bold text-white placeholder:text-slate-500 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            />
            {hasAnswer && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <Check className="h-4 w-4" aria-hidden="true" />
                Jawaban tersimpan: kalimat ({selectedAnswer})
              </span>
            )}
          </div>
          {question.promptNote && (
            <p className="mt-2.5 text-xs italic text-slate-400">{question.promptNote}</p>
          )}
        </div>
      )}

      {/* Action Footer: TTS + Pembahasan */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/75 pt-4">
        <NarratorBar
          narrator={narrator}
          id={`question-${question.id}`}
          text={narrationText}
          label="Baca Soal"
          compact
          langOverride={question.langHint}
        />

        <button
          type="button"
          onClick={() => onOpenExplanation(question)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-500/15 px-4 py-2 text-xs font-bold tracking-wide text-indigo-100 transition-colors hover:bg-indigo-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <BookOpenCheck className="h-4 w-4 text-indigo-300" aria-hidden="true" />
          BUKA PEMBAHASAN
        </button>
      </div>
    </GlowingFrame>
  );
}
