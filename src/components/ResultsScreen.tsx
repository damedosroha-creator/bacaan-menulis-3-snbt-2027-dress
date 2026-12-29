import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Info,
  Maximize2,
  Minimize2,
  MinusCircle,
  RotateCcw,
  Target,
  XCircle,
} from 'lucide-react';
import { IrtScoreResult, QuestionItem } from '../types/exam';
import { GlowingFrame } from './GlowingFrame';

interface ResultsScreenProps {
  result: IrtScoreResult;
  questions: QuestionItem[];
  onOpenExplanation: (question: QuestionItem) => void;
  onBackToExam: () => void;
  onRequestReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  fullscreenSupported: boolean;
}

export function ResultsScreen({
  result,
  questions,
  onOpenExplanation,
  onBackToExam,
  onRequestReset,
  isFullscreen,
  onToggleFullscreen,
  fullscreenSupported,
}: ResultsScreenProps) {
  const normalizedProgress = Math.min(Math.max((result.score - 200) / 600, 0), 1);
  const circumference = 2 * Math.PI * 84;
  const strokeOffset = circumference * (1 - normalizedProgress);

  const ringColor =
    result.score >= 700
      ? '#34D399'
      : result.score >= 580
      ? '#38BDF8'
      : result.score >= 440
      ? '#FBBF24'
      : '#FB7185';

  return (
    <div className="min-h-screen bg-[#070B14] bg-orbital-grid text-slate-100 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#070B14]/96">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <span className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-base">
            GACOR MISTER JONAS 3
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToExam}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Soal
            </button>
            {fullscreenSupported && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-700 bg-slate-900/70 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-8">
        {/* Hero Score Card */}
        <GlowingFrame variant="stimulus" innerClassName="p-6 sm:p-9">
          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-center">
            {/* Animated SVG IRT Gauge */}
            <div className="mx-auto flex flex-col items-center">
              <div className="relative flex h-52 w-52 items-center justify-center">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 200 200" aria-hidden="true">
                  <circle
                    cx="100"
                    cy="100"
                    r="84"
                    fill="none"
                    stroke="rgba(148,163,184,0.16)"
                    strokeWidth="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="84"
                    fill="none"
                    stroke={ringColor}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[11px] font-medium tracking-wider text-slate-400 uppercase">
                    Estimasi IRT
                  </span>
                  <span
                    data-testid="irt-score-value"
                    className="font-mono-tabular text-5xl font-bold text-white"
                  >
                    {result.score}
                  </span>
                  <span className="mt-1 text-xs font-semibold" style={{ color: ringColor }}>
                    {result.tierLabel}
                  </span>
                </div>
              </div>
              <span className="mt-1 font-mono-tabular text-xs text-slate-400">
                Skala 200–800 · θ = {result.theta >= 0 ? `+${result.theta}` : result.theta}
              </span>
            </div>

            {/* Summary & Counts */}
            <div className="space-y-5">
              <div>
                <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Hasil Evaluasi Try Out SNBT 2027
                </h1>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-300">
                  {result.motivationMessage}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-slate-800 py-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Benar
                  </div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {result.correctCount}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-rose-300">
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    Salah
                  </div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {result.incorrectCount}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MinusCircle className="h-4 w-4" aria-hidden="true" />
                    Kosong
                  </div>
                  <div className="mt-1 font-mono-tabular text-2xl font-bold text-white">
                    {result.unansweredCount}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                <span>
                  Prioritas Latihan:{' '}
                  <strong className="font-semibold text-amber-300">{result.studyPriority}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  SE(θ): ±{result.standardError}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  Indeks Kesulitan Terjawab:{' '}
                  {result.weightedDifficultyBonus >= 0
                    ? `+${result.weightedDifficultyBonus}`
                    : result.weightedDifficultyBonus}
                </span>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <p>
                  Catatan: Skor IRT yang ditampilkan dihitung menggunakan model estimasi 2PL (EAP)
                  sebagai <strong className="text-slate-200">simulasi mandiri</strong> berdasarkan
                  parameter kesulitan dan daya pembeda internal bank soal, bukan skor resmi SNBT
                  maupun hasil kalibrasi IRT nasional.
                </p>
              </div>
            </div>
          </div>
        </GlowingFrame>

        {/* Competency Analysis & Recommendations */}
        <section aria-labelledby="competency-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-sky-400" aria-hidden="true" />
            <h2 id="competency-heading" className="font-display text-xl font-bold text-white">
              Analisis Performa & Rekomendasi Kompetensi
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {result.competencies.map((comp) => {
              const barColor =
                comp.level === 'Kuat'
                  ? 'bg-emerald-400'
                  : comp.level === 'Perlu Penguatan'
                  ? 'bg-amber-400'
                  : 'bg-rose-400';
              const textColor =
                comp.level === 'Kuat'
                  ? 'text-emerald-300'
                  : comp.level === 'Perlu Penguatan'
                  ? 'text-amber-300'
                  : 'text-rose-300';

              return (
                <div
                  key={comp.competency}
                  className="rounded-2xl border border-slate-800 bg-[#0D1526]/90 p-5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {comp.competency}
                    </h3>
                    <span className={`text-xs font-semibold ${textColor}`}>{comp.level}</span>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400 font-mono-tabular">
                    <span>
                      {comp.correct} benar · {comp.incorrect} salah · {comp.unanswered} kosong
                    </span>
                    <span className="font-bold text-slate-200">{comp.accuracy}%</span>
                  </div>

                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${barColor} transition-all duration-500`}
                      style={{ width: `${comp.accuracy}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {comp.recommendation}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Question-by-Question Review */}
        <section aria-labelledby="review-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="review-heading" className="font-display text-xl font-bold text-white">
              Rincian Jawaban Per Soal (01–20)
            </h2>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-200 transition-colors hover:bg-rose-500/20 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              RESET PROGRES & ULANGI
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0D1526]/90">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-800 text-xs text-slate-400">
                <tr>
                  <th className="px-4 py-3 font-medium">No.</th>
                  <th className="px-4 py-3 font-medium">Kompetensi</th>
                  <th className="px-4 py-3 font-medium">Jawabanmu</th>
                  <th className="px-4 py-3 font-medium">Kunci</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {result.evaluations.map((ev) => {
                  const qObj = questions.find((q) => q.id === ev.questionId)!;
                  return (
                    <tr key={ev.questionId} className="hover:bg-slate-800/35">
                      <td className="px-4 py-3 font-mono-tabular font-bold text-white">
                        {String(ev.number).padStart(2, '0')}
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-300">{ev.competency}</td>
                      <td className="px-4 py-3 font-mono-tabular text-slate-200">
                        {ev.userAnswer || '—'}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular font-bold text-emerald-300">
                        {ev.correctAnswer}
                      </td>
                      <td className="px-4 py-3 text-xs font-semibold">
                        {ev.status === 'correct' && (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Benar
                          </span>
                        )}
                        {ev.status === 'incorrect' && (
                          <span className="inline-flex items-center gap-1 text-rose-300">
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Salah
                          </span>
                        )}
                        {ev.status === 'unanswered' && (
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Kosong
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenExplanation(qObj)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/15 px-3 py-1.5 text-xs font-semibold text-indigo-200 transition-colors hover:bg-indigo-500/25 whitespace-nowrap cursor-pointer"
                        >
                          <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Pembahasan
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
