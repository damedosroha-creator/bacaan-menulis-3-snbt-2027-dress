import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { QUESTION_GROUPS, QUESTIONS, TOTAL_QUESTIONS } from './data/questions';
import { AnswerMap, AppView, QuestionItem } from './types/exam';
import { evaluateExam } from './utils/irt';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { useFullscreen } from './hooks/useFullscreen';
import { CoverScreen } from './components/CoverScreen';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ExplanationModal } from './components/ExplanationModal';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ResultsScreen } from './components/ResultsScreen';

const STORAGE_KEY = 'gmj3_snbt2027_pbm_progress_v1';

interface SavedProgress {
  answers: AnswerMap;
  flaggedIds: number[];
  currentGroupIndex: number;
}

function loadSavedProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { answers: {}, flaggedIds: [], currentGroupIndex: 0 };
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    const idx =
      typeof parsed.currentGroupIndex === 'number' &&
      parsed.currentGroupIndex >= 0 &&
      parsed.currentGroupIndex < QUESTION_GROUPS.length
        ? parsed.currentGroupIndex
        : 0;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      currentGroupIndex: idx,
    };
  } catch {
    return { answers: {}, flaggedIds: [], currentGroupIndex: 0 };
  }
}

export default function App() {
  const initialProgress = useMemo(() => loadSavedProgress(), []);
  const shouldAutostart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [view, setView] = useState<AppView>(shouldAutostart ? 'exam' : 'cover');
  const [currentGroupIndex, setCurrentGroupIndex] = useState<number>(
    initialProgress.currentGroupIndex
  );
  const [answers, setAnswers] = useState<AnswerMap>(initialProgress.answers);
  const [flaggedIds, setFlaggedIds] = useState<number[]>(initialProgress.flaggedIds);
  const [activeExplanation, setActiveExplanation] = useState<QuestionItem | null>(null);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const narrator = useSpeechNarrator();
  const { isFullscreen, toggleFullscreen, supported: fullscreenSupported } = useFullscreen();

  // Persist progress in localStorage seamlessly
  useEffect(() => {
    try {
      const payload: SavedProgress = { answers, flaggedIds, currentGroupIndex };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota or private-mode restrictions
    }
  }, [answers, flaggedIds, currentGroupIndex]);

  // Never auto-play narration on slide or view transitions
  useEffect(() => {
    narrator.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentGroupIndex, view]);

  const currentGroup = QUESTION_GROUPS[currentGroupIndex];
  const currentQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.groupId === currentGroup.id),
    [currentGroup.id]
  );

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => (answers[q.id] ?? '').trim().length > 0).length,
    [answers]
  );
  const unansweredCount = TOTAL_QUESTIONS - answeredCount;
  const progressPercent = Math.round((answeredCount / TOTAL_QUESTIONS) * 100);

  const evaluationResult = useMemo(
    () => evaluateExam(QUESTIONS, answers),
    [answers]
  );

  const handleSelectAnswer = useCallback((questionId: number, value: string) => {
    setAnswers((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[questionId];
        return next;
      }
      return { ...prev, [questionId]: value };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setFlaggedIds((prev) =>
      prev.includes(questionId) ? prev.filter((id) => id !== questionId) : [...prev, questionId]
    );
  }, []);

  const goToGroup = useCallback((index: number) => {
    const safeIdx = Math.min(Math.max(index, 0), QUESTION_GROUPS.length - 1);
    setCurrentGroupIndex(safeIdx);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToQuestion = useCallback(
    (groupIndex: number, questionNumber: number) => {
      setCurrentGroupIndex(groupIndex);
      setMobileNavOpen(false);
      window.setTimeout(() => {
        const target = document.querySelector(`[data-testid="question-card-${questionNumber}"]`);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 90);
    },
    []
  );

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    setAnswers({});
    setFlaggedIds([]);
    setCurrentGroupIndex(0);
    setActiveExplanation(null);
    setShowResetDialog(false);
    setView('exam');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleConfirmSubmit = useCallback(() => {
    narrator.stop();
    setShowSubmitDialog(false);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const hasSavedProgress = answeredCount > 0 || flaggedIds.length > 0;

  if (view === 'cover') {
    return (
      <CoverScreen
        onStart={() => setView('exam')}
        hasSavedProgress={hasSavedProgress}
        answeredCount={answeredCount}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        fullscreenSupported={fullscreenSupported}
      />
    );
  }

  if (view === 'results') {
    return (
      <>
        <ResultsScreen
          result={evaluationResult}
          questions={QUESTIONS}
          onOpenExplanation={(q) => setActiveExplanation(q)}
          onBackToExam={() => setView('exam')}
          onRequestReset={() => setShowResetDialog(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          fullscreenSupported={fullscreenSupported}
        />

        <ExplanationModal
          question={activeExplanation}
          onClose={() => setActiveExplanation(null)}
          narrator={narrator}
          userAnswer={activeExplanation ? answers[activeExplanation.id] : undefined}
        />

        <ConfirmDialog
          open={showResetDialog}
          title="Reset Seluruh Progres?"
          description="Semua jawaban dan tanda ragu Anda akan dihapus dan seluruh 20 soal akan kembali berstatus belum dijawab. Data soal, kunci jawaban, dan pembahasan tetap aman."
          confirmLabel="Ya, Reset Progres"
          cancelLabel="Batal"
          variant="danger"
          onConfirm={handleConfirmReset}
          onCancel={() => setShowResetDialog(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B14] bg-orbital-grid text-slate-100 flex flex-col">
      {/* Compact Sticky Exam Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/85 bg-[#070B14]/96">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setView('cover')}
              className="font-display text-sm font-bold tracking-tight text-white hover:text-sky-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:text-base"
              title="Kembali ke halaman cover"
            >
              GACOR MISTER JONAS 3
            </button>
            <span aria-hidden="true" className="hidden md:inline text-slate-700">
              ·
            </span>
            <span className="hidden md:inline font-mono-tabular text-xs text-slate-400 whitespace-nowrap shrink-0">
              Progres {answeredCount}/{TOTAL_QUESTIONS} ({progressPercent}%)
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile navigator toggle */}
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Buka navigasi nomor soal"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50 lg:hidden whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4 text-sky-400" aria-hidden="true" />
              <span className="font-mono-tabular">
                {answeredCount}/{TOTAL_QUESTIONS}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowResetDialog(true)}
              aria-label="Reset progres pengerjaan"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-rose-400/60 hover:text-rose-200 whitespace-nowrap cursor-pointer sm:px-3"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESET PROGRES</span>
            </button>

            {fullscreenSupported && (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Keluar dari mode fullscreen' : 'Masuk ke mode fullscreen'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowSubmitDialog(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-sky-600 px-3 text-xs font-bold text-white transition-colors hover:bg-sky-500 whitespace-nowrap cursor-pointer sm:px-4"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Selesai & Kumpulkan</span>
              <span className="sm:hidden">Selesai</span>
            </button>
          </div>
        </div>

        {/* Hairline Progress Indicator */}
        <div className="h-[2px] w-full bg-slate-900">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Main Workspace */}
      <main className="mx-auto grid w-full max-w-[1380px] flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_270px] lg:items-start">
        <div className="space-y-6 min-w-0">
          {/* Slide indicator row */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-white">
                Slide {currentGroupIndex + 1} dari {QUESTION_GROUPS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-sky-300">{currentGroup.label}</span>
              <span aria-hidden="true">·</span>
              <span>
                Soal {String(currentGroup.questionNumbers[0]).padStart(2, '0')}
                {currentGroup.questionNumbers.length > 1
                  ? `–${String(
                      currentGroup.questionNumbers[currentGroup.questionNumbers.length - 1]
                    ).padStart(2, '0')}`
                  : ''}
              </span>
            </div>
            <span className="font-mono-tabular text-[11px] text-slate-400">
              Pemahaman Bacaan dan Menulis · SNBT 2027
            </span>
          </div>

          {/* Stimulus Panel (kept together with all dependent questions on one slide) */}
          <StimulusPanel group={currentGroup} narrator={narrator} />

          {/* Dependent Questions */}
          <div className="space-y-5">
            {currentQuestions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                selectedAnswer={answers[question.id] ?? ''}
                isFlagged={flaggedIds.includes(question.id)}
                onSelectAnswer={handleSelectAnswer}
                onToggleFlag={handleToggleFlag}
                onOpenExplanation={(q) => setActiveExplanation(q)}
                narrator={narrator}
              />
            ))}
          </div>

          {/* Bottom Prev / Next Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={currentGroupIndex === 0}
              onClick={() => goToGroup(currentGroupIndex - 1)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Slide Sebelumnya
            </button>

            {currentGroupIndex < QUESTION_GROUPS.length - 1 ? (
              <button
                type="button"
                onClick={() => goToGroup(currentGroupIndex + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-500 cursor-pointer"
              >
                Slide Berikutnya
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSubmitDialog(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Selesai & Lihat Skor IRT
              </button>
            )}
          </div>
        </div>

        {/* Desktop Sticky Navigator */}
        <div className="hidden lg:sticky lg:top-[76px] lg:block">
          <QuestionNavigator
            questions={QUESTIONS}
            groups={QUESTION_GROUPS}
            currentGroupIndex={currentGroupIndex}
            answers={answers}
            flaggedIds={flaggedIds}
            onJumpToQuestion={handleJumpToQuestion}
            onJumpToGroup={goToGroup}
          />
        </div>
      </main>

      {/* Motivational Footer (unique per slide!) */}
      <footer className="mt-8 border-t border-slate-800/80 bg-[#0A101E]/85">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-center gap-2.5 px-4 py-4 text-center sm:px-6">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p
            data-testid="slide-motivation"
            className="text-xs font-medium leading-relaxed text-slate-300 sm:text-sm"
          >
            {currentGroup.motivation}
          </p>
        </div>
      </footer>

      {/* Mobile Navigator Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#04070E]/86 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Panel Navigasi Soal"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="h-full w-full max-w-xs overflow-y-auto border-l border-slate-800 bg-[#070B14] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-white">Peta Soal</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                aria-label="Tutup navigasi soal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <QuestionNavigator
              questions={QUESTIONS}
              groups={QUESTION_GROUPS}
              currentGroupIndex={currentGroupIndex}
              answers={answers}
              flaggedIds={flaggedIds}
              onJumpToQuestion={handleJumpToQuestion}
              onJumpToGroup={goToGroup}
            />
          </div>
        </div>
      )}

      {/* Explanation Panel */}
      <ExplanationModal
        question={activeExplanation}
        onClose={() => setActiveExplanation(null)}
        narrator={narrator}
        userAnswer={activeExplanation ? answers[activeExplanation.id] : undefined}
      />

      {/* Reset Progress Confirmation */}
      <ConfirmDialog
        open={showResetDialog}
        title="Reset Seluruh Progres?"
        description="Tindakan ini akan menghapus seluruh jawaban dan tanda ragu Anda, lalu mengembalikan aplikasi ke kondisi awal. Data soal, kunci jawaban, dan pembahasan tidak akan terhapus."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetDialog(false)}
      />

      {/* Submit Exam Confirmation */}
      <ConfirmDialog
        open={showSubmitDialog}
        title="Kumpulkan Jawaban Try Out?"
        description="Pastikan Anda sudah meninjau soal yang ditandai ragu. Setelah dikumpulkan, skor simulasi IRT (200–800) dan analisis kompetensi akan ditampilkan."
        confirmLabel="Ya, Kumpulkan Sekarang"
        cancelLabel="Tinjau Lagi"
        variant="primary"
        details={[
          `Dijawab       : ${answeredCount} soal`,
          `Belum dijawab : ${unansweredCount} soal`,
          `Ditandai ragu : ${flaggedIds.length} soal`,
        ]}
        onConfirm={handleConfirmSubmit}
        onCancel={() => setShowSubmitDialog(false)}
      />
    </div>
  );
}
