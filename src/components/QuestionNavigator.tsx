import { Check, Flag } from 'lucide-react';
import { AnswerMap, QuestionGroup, QuestionItem } from '../types/exam';

interface QuestionNavigatorProps {
  questions: QuestionItem[];
  groups: QuestionGroup[];
  currentGroupIndex: number;
  answers: AnswerMap;
  flaggedIds: number[];
  onJumpToQuestion: (groupIndex: number, questionNumber: number) => void;
  onJumpToGroup: (groupIndex: number) => void;
}

export function QuestionNavigator({
  questions,
  groups,
  currentGroupIndex,
  answers,
  flaggedIds,
  onJumpToQuestion,
  onJumpToGroup,
}: QuestionNavigatorProps) {
  const answeredCount = questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;

  return (
    <aside
      aria-label="Navigasi Nomor Soal"
      className="rounded-2xl border border-slate-800/90 bg-[#0D1526]/90 p-4 sm:p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display text-sm font-bold text-white">Navigasi Soal</h2>
        <span className="font-mono-tabular text-xs font-semibold text-sky-300">
          {answeredCount}/{questions.length}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${Math.round((answeredCount / Math.max(questions.length, 1)) * 100)}%` }}
        />
      </div>

      {/* Number Grid */}
      <div className="grid grid-cols-5 gap-2">
        {questions.map((q) => {
          const isAnswered = (answers[q.id] ?? '').trim().length > 0;
          const isFlagged = flaggedIds.includes(q.id);
          const groupIdx = groups.findIndex((g) => g.id === q.groupId);
          const isCurrentGroup = groupIdx === currentGroupIndex;

          let styleClasses =
            'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white';
          let statusText = 'belum dijawab';

          if (isFlagged) {
            styleClasses =
              'border-amber-400/80 bg-amber-500/20 text-amber-200 hover:bg-amber-500/30';
            statusText = isAnswered ? 'dijawab dan ditandai ragu' : 'ditandai ragu';
          } else if (isAnswered) {
            styleClasses =
              'border-emerald-400/60 bg-emerald-500/18 text-emerald-200 hover:bg-emerald-500/28';
            statusText = 'sudah dijawab';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onJumpToQuestion(groupIdx, q.number)}
              aria-label={`Soal ${q.number}, ${statusText}`}
              aria-current={isCurrentGroup ? 'true' : undefined}
              className={`relative flex h-10 w-full items-center justify-center rounded-lg border font-mono-tabular text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${styleClasses} ${
                isCurrentGroup ? 'ring-2 ring-sky-400/70 ring-offset-1 ring-offset-[#0D1526]' : ''
              }`}
            >
              <span>{q.number}</span>
              {isFlagged ? (
                <Flag
                  className="absolute right-1 top-1 h-2.5 w-2.5 text-amber-300"
                  aria-hidden="true"
                />
              ) : isAnswered ? (
                <Check
                  className="absolute right-1 top-1 h-2.5 w-2.5 text-emerald-300"
                  aria-hidden="true"
                />
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Group quick switcher */}
      <div className="mt-4 border-t border-slate-800/80 pt-3">
        <p className="mb-2 text-[11px] font-medium text-slate-400">Kelompok Stimulus</p>
        <div className="flex flex-wrap gap-1.5">
          {groups.map((g, idx) => {
            const active = idx === currentGroupIndex;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onJumpToGroup(idx)}
                className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-400/50'
                    : 'bg-slate-900/70 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dual-coded legend (icon + text, never hue alone) */}
      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
          Dijawab
        </span>
        <span className="inline-flex items-center gap-1">
          <Flag className="h-3 w-3 text-amber-400" aria-hidden="true" />
          Ragu
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-sm border border-slate-600 bg-slate-900" aria-hidden="true" />
          Kosong
        </span>
      </div>
    </aside>
  );
}
