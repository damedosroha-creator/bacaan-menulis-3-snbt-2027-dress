export type QuestionType = 'mcq' | 'numeric';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export type CompetencyCategory =
  | 'Ejaan & Tanda Baca'
  | 'Konjungsi & Kohesi'
  | 'Kalimat Efektif'
  | 'Diksi & Morfologi'
  | 'Gagasan & Struktur Teks';

export interface QuestionExplanation {
  formal: string[];
  gacor: string[];
  keyInsight: string;
  trapWarning?: string;
}

export interface QuestionItem {
  id: number;
  number: number;
  groupId: string;
  type: QuestionType;
  prompt: string;
  promptNote?: string;
  orderedItems?: { number: number; text: string }[];
  options?: QuestionOption[];
  correctAnswer: string;
  competency: CompetencyCategory;
  /** IRT 2PL discrimination parameter (higher = sharper differentiation) */
  irtA: number;
  /** IRT 2PL difficulty parameter (in logits, typical range -1.5 to +2.2) */
  irtB: number;
  explanation: QuestionExplanation;
  /** Optional explicit English override hint or auto-detected */
  langHint?: 'id-ID' | 'en-US';
}

export interface StimulusSentence {
  number: number;
  text: string;
  /** Words rendered bold inside the sentence (for spelling/word-check items like Q2) */
  boldWords?: string[];
  /** Optional marker label such as "[...]" is kept inline in text */
}

export interface StimulusParagraph {
  sentences: StimulusSentence[];
}

export interface QuestionGroup {
  id: string;
  slideIndex: number;
  label: string;
  title?: string;
  showTitle: boolean;
  instruction?: string;
  sourceNote?: string;
  stimulusType: 'multi-paragraph' | 'single-paragraph' | 'standalone-order';
  paragraphs: StimulusParagraph[];
  questionNumbers: number[];
  motivation: string;
}

export type AnswerMap = Record<number, string>;

export interface QuestionEvaluation {
  questionId: number;
  number: number;
  competency: CompetencyCategory;
  userAnswer: string;
  correctAnswer: string;
  status: 'correct' | 'incorrect' | 'unanswered';
  difficulty: number;
  discrimination: number;
}

export interface CompetencyBreakdown {
  competency: CompetencyCategory;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracy: number;
  level: 'Kuat' | 'Perlu Penguatan' | 'Prioritas Utama';
  recommendation: string;
}

export interface IrtScoreResult {
  score: number;
  theta: number;
  standardError: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  totalQuestions: number;
  weightedDifficultyBonus: number;
  evaluations: QuestionEvaluation[];
  competencies: CompetencyBreakdown[];
  tierLabel: string;
  motivationMessage: string;
  studyPriority: string;
}

export type AppView = 'cover' | 'exam' | 'results';
