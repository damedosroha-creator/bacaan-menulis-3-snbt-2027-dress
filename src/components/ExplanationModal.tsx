import { useEffect, useState } from 'react';
import { CheckCircle2, GraduationCap, Lightbulb, X, Zap, AlertTriangle } from 'lucide-react';
import { QuestionItem } from '../types/exam';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  question: QuestionItem | null;
  onClose: () => void;
  narrator: SpeechNarratorState;
  userAnswer?: string;
}

export function ExplanationModal({
  question,
  onClose,
  narrator,
  userAnswer,
}: ExplanationModalProps) {
  const [activeTab, setActiveTab] = useState<'formal' | 'gacor'>('formal');

  useEffect(() => {
    setActiveTab('formal');
  }, [question?.id]);

  useEffect(() => {
    if (!question) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        narrator.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, onClose, narrator]);

  if (!question) return null;

  const fullExplanationSpeech = `Pembahasan soal nomor ${question.number}. Kunci jawaban adalah ${
    question.type === 'numeric' ? `kalimat ${question.correctAnswer}` : question.correctAnswer
  }. Pembahasan formal: ${question.explanation.formal.join(' ')} Cara cepat strategi gacor: ${question.explanation.gacor.join(' ')}`;

  const handleClose = () => {
    if (narrator.activeId === `explanation-${question.id}`) {
      narrator.stop();
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#04070E]/88 p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={handleClose}
    >
      <div
        className="wave-outline max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-t-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wave-outline-inner flex max-h-[calc(90vh-3px)] flex-col rounded-t-[14px] sm:rounded-[14px]">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 px-6 py-4">
            <div>
              <h3
                id="explanation-modal-title"
                className="font-display text-lg font-bold text-white"
              >
                Pembahasan Soal {String(question.number).padStart(2, '0')}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>{question.competency}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Kunci:{' '}
                  {question.type === 'numeric'
                    ? `Kalimat (${question.correctAnswer})`
                    : `Opsi ${question.correctAnswer}`}
                </span>
                {userAnswer && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Jawabanmu: {userAnswer}</span>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup panel pembahasan"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Mode tabs & narrator */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-slate-900/50 px-6 py-3">
            <div className="inline-flex rounded-xl bg-slate-950/80 p-1" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'formal'}
                onClick={() => setActiveTab('formal')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'formal'
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Pembahasan Formal
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'gacor'}
                onClick={() => setActiveTab('gacor')}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'gacor'
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Zap className="h-4 w-4" aria-hidden="true" />
                Cara Cepat GACOR
              </button>
            </div>

            <NarratorBar
              narrator={narrator}
              id={`explanation-${question.id}`}
              text={fullExplanationSpeech}
              label="Baca Pembahasan"
              compact
            />
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
            {activeTab === 'formal' ? (
              <div className="space-y-3 text-[15px] leading-[1.75] text-slate-200">
                {question.explanation.formal.map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {question.explanation.gacor.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-[15px] leading-relaxed text-slate-100"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/20 font-mono-tabular text-xs font-bold text-amber-300">
                      {idx + 1}
                    </span>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Key Insight */}
            <div className="rounded-xl border border-sky-500/25 bg-sky-500/8 p-4">
              <div className="mb-1 flex items-center gap-2 text-xs font-bold text-sky-300">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                Inti Konsep SNBT 2027
              </div>
              <p className="text-sm leading-relaxed text-slate-200">
                {question.explanation.keyInsight}
              </p>
            </div>

            {/* Optional Trap Warning */}
            {question.explanation.trapWarning && (
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 p-4">
                <div className="mb-1 flex items-center gap-2 text-xs font-bold text-rose-300">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Waspadai Jebakan
                </div>
                <p className="text-sm leading-relaxed text-slate-200">
                  {question.explanation.trapWarning}
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end border-t border-slate-800 px-6 py-3.5">
            <button
              type="button"
              onClick={handleClose}
              className="min-h-[40px] rounded-xl bg-slate-800 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-700 cursor-pointer"
            >
              Tutup Pembahasan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
