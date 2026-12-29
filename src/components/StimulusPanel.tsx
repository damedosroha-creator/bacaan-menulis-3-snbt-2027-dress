import { ReactNode } from 'react';
import { QuestionGroup, StimulusSentence } from '../types/exam';
import { SpeechNarratorState } from '../hooks/useSpeechNarrator';
import { GlowingFrame } from './GlowingFrame';
import { NarratorBar } from './NarratorBar';

interface StimulusPanelProps {
  group: QuestionGroup;
  narrator: SpeechNarratorState;
}

function renderSentenceContent(sentence: StimulusSentence): ReactNode {
  const parts: ReactNode[] = [];
  let remaining = sentence.text;

  // Replace inline [...] blank marker and boldWords cleanly without raw HTML injection
  const tokens: { text: string; type: 'plain' | 'bold' | 'blank' }[] = [];

  const blankSplit = remaining.split(/(\[\.\.\.\])/g);
  for (const segment of blankSplit) {
    if (segment === '[...]') {
      tokens.push({ text: '[...]', type: 'blank' });
      continue;
    }

    if (!sentence.boldWords || sentence.boldWords.length === 0) {
      tokens.push({ text: segment, type: 'plain' });
      continue;
    }

    const escaped = sentence.boldWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`(\\b(?:${escaped.join('|')})\\b)`, 'g');
    const subParts = segment.split(regex);
    for (const sp of subParts) {
      if (!sp) continue;
      const isBold = sentence.boldWords.includes(sp);
      tokens.push({ text: sp, type: isBold ? 'bold' : 'plain' });
    }
  }

  tokens.forEach((tok, idx) => {
    if (tok.type === 'bold') {
      parts.push(
        <strong
          key={idx}
          className="font-bold text-white underline decoration-sky-400/50 decoration-dotted underline-offset-4"
        >
          {tok.text}
        </strong>
      );
    } else if (tok.type === 'blank') {
      parts.push(
        <span
          key={idx}
          className="mx-1 inline-block rounded border border-dashed border-sky-400/60 bg-sky-500/10 px-2 py-0.5 font-mono-tabular text-xs font-semibold text-sky-300"
        >
          [...]
        </span>
      );
    } else {
      parts.push(<span key={idx}>{tok.text}</span>);
    }
  });

  return parts;
}

export function buildGroupNarrationText(group: QuestionGroup): string {
  const header = group.showTitle && group.title ? `${group.title}. ` : '';
  const body = group.paragraphs
    .map((p) => p.sentences.map((s) => `Kalimat ${s.number}. ${s.text}`).join(' '))
    .join(' Paragraf berikutnya. ');
  return `${header}${body}`;
}

export function StimulusPanel({ group, narrator }: StimulusPanelProps) {
  if (group.stimulusType === 'standalone-order') return null;

  const narrationText = buildGroupNarrationText(group);

  return (
    <GlowingFrame variant="stimulus" innerClassName="p-5 sm:p-7" testId="stimulus-panel">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
        <div>
          {group.showTitle && group.title ? (
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {group.title}
            </h2>
          ) : (
            <h2 className="font-display text-base font-semibold tracking-tight text-sky-300">
              Bacalah teks berikut dengan saksama
            </h2>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>
              Soal {String(group.questionNumbers[0]).padStart(2, '0')}
              {group.questionNumbers.length > 1
                ? ` s.d. ${String(group.questionNumbers[group.questionNumbers.length - 1]).padStart(2, '0')}`
                : ''}
            </span>
            <span aria-hidden="true">·</span>
            <span>{group.paragraphs.length} paragraf</span>
          </div>
        </div>

        <NarratorBar
          narrator={narrator}
          id={`stimulus-${group.id}`}
          text={narrationText}
          label="Baca Teks"
        />
      </div>

      <article className="space-y-4 text-[15px] leading-[1.85] text-slate-200 sm:text-[16px]">
        {group.paragraphs.map((paragraph, pIdx) => (
          <p key={pIdx} className="text-pretty indent-6 sm:indent-8">
            {paragraph.sentences.map((sentence, sIdx) => (
              <span key={sentence.number}>
                <sup className="mr-1 font-mono-tabular text-[11px] font-bold text-sky-400 select-none">
                  {sentence.number}
                </sup>
                {renderSentenceContent(sentence)}
                {sIdx < paragraph.sentences.length - 1 ? ' ' : ''}
              </span>
            ))}
          </p>
        ))}
      </article>

      {(group.sourceNote || group.instruction) && (
        <div className="mt-5 space-y-2 border-t border-slate-800/70 pt-4 text-xs leading-relaxed text-slate-400">
          {group.sourceNote && <p className="italic">{group.sourceNote}</p>}
          {group.instruction && <p className="text-slate-300/90">{group.instruction}</p>}
        </div>
      )}
    </GlowingFrame>
  );
}
