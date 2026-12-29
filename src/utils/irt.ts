import {
  AnswerMap,
  CompetencyBreakdown,
  CompetencyCategory,
  IrtScoreResult,
  QuestionEvaluation,
  QuestionItem,
} from '../types/exam';
import { RESULT_MOTIVATIONS } from '../data/motivations';

const MIN_IRT_SCORE = 200;
const MAX_IRT_SCORE = 800;

/**
 * Normalize numeric answers like " 012 ", "12.", or "12" so short-answer grading
 * is fair without accepting invalid text.
 */
export function normalizeNumericAnswer(value: string): string {
  const cleaned = value.trim().replace(/[.,\s]+$/g, '').replace(/^\s+/g, '');
  if (!/^\d+$/.test(cleaned)) {
    return cleaned.toLowerCase();
  }
  return String(Number(cleaned));
}

export function isAnswerCorrect(question: QuestionItem, rawAnswer: string | undefined): boolean {
  if (!rawAnswer || rawAnswer.trim() === '') return false;
  if (question.type === 'numeric') {
    return normalizeNumericAnswer(rawAnswer) === normalizeNumericAnswer(question.correctAnswer);
  }
  return rawAnswer.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
}

/**
 * 2-Parameter Logistic (2PL) probability of a correct response given ability theta.
 * P(correct | theta) = 1 / (1 + exp(-a * (theta - b)))
 */
export function probability2PL(theta: number, discrimination: number, difficulty: number): number {
  const z = discrimination * (theta - difficulty);
  if (z > 30) return 1;
  if (z < -30) return 0;
  return 1 / (1 + Math.exp(-z));
}

/**
 * Expected A Posteriori (EAP) ability estimation under a 2PL IRT model
 * with a standard normal prior N(0, 1).
 *
 * Uses discrete quadrature over [-4, 4] so convergence is guaranteed
 * even for all-correct, all-wrong, or all-unanswered response vectors.
 */
export function estimateThetaEAP(
  responses: { correct: boolean; answered: boolean; a: number; b: number }[]
): { theta: number; standardError: number } {
  const minTheta = -4;
  const maxTheta = 4;
  const steps = 161;
  const stepSize = (maxTheta - minTheta) / (steps - 1);

  const logWeights: number[] = [];
  const grid: number[] = [];

  for (let i = 0; i < steps; i++) {
    const t = minTheta + i * stepSize;
    grid.push(t);
    // Standard normal log-prior (up to constant)
    let logPost = -0.5 * t * t;

    for (const r of responses) {
      const p = probability2PL(t, r.a, r.b);
      const clampedP = Math.min(Math.max(p, 1e-9), 1 - 1e-9);
      // Treat unanswered items as incorrect for conservative simulation scoring
      if (r.answered && r.correct) {
        logPost += Math.log(clampedP);
      } else {
        logPost += Math.log(1 - clampedP);
      }
    }
    logWeights.push(logPost);
  }

  const maxLog = Math.max(...logWeights);
  let sumW = 0;
  const weights: number[] = [];

  for (const lw of logWeights) {
    const w = Math.exp(lw - maxLog);
    weights.push(w);
    sumW += w;
  }

  let mean = 0;
  for (let i = 0; i < steps; i++) {
    mean += grid[i] * (weights[i] / sumW);
  }

  let variance = 0;
  for (let i = 0; i < steps; i++) {
    const diff = grid[i] - mean;
    variance += diff * diff * (weights[i] / sumW);
  }

  return {
    theta: mean,
    standardError: Math.sqrt(Math.max(variance, 0)),
  };
}

/**
 * Map IRT theta cleanly onto the SNBT-inspired simulated range [200, 800]
 * using a logistic-bounded affine scale calibrated so:
 * - all wrong / unanswered anchors right at 200
 * - all correct anchors right at 800
 * - harder questions solved raise theta more than easier questions with identical raw count.
 */
export function mapThetaToScore(
  theta: number,
  allWrongTheta: number,
  allCorrectTheta: number,
  answeredCount: number,
  correctCount: number
): number {
  if (answeredCount === 0 || correctCount === 0) return MIN_IRT_SCORE;
  if (allCorrectTheta <= allWrongTheta) return MIN_IRT_SCORE;

  const normalized = (theta - allWrongTheta) / (allCorrectTheta - allWrongTheta);
  const clamped = Math.min(Math.max(normalized, 0), 1);
  return Math.round(MIN_IRT_SCORE + clamped * (MAX_IRT_SCORE - MIN_IRT_SCORE));
}

const COMPETENCY_RECOMMENDATIONS: Record<CompetencyCategory, string> = {
  'Ejaan & Tanda Baca':
    'Latih kembali hukum peluluhan awalan meN- (K-T-S-P), pemakaian koma ganda di tengah kalimat, dan huruf kapital nama diri vs kategori geografis sesuai EYD V.',
  'Konjungsi & Kohesi':
    'Bedakan konjungsi intrakalimat (karena, sebab, sehingga) dari antarkalimat (oleh karena itu), serta cermati rujukan anaforis saat menyisipkan kalimat.',
  'Kalimat Efektif':
    'Biasakan membedah unsur inti Subjek–Predikat agar peka terhadap kalimat fragmentaris akibat "yang", koma pemisah S–P, dan pleonasme konjungsi.',
  'Diksi & Morfologi':
    'Perkuat kepekaan kelas kata (verba vs nomina setelah "ada") serta kolokasi istilah akademik dalam bacaan sains dan sosial.',
  'Gagasan & Struktur Teks':
    'Latih teknik memetakan ide pokok lintas paragraf dan pasangan kalimat wajib agar tidak terjebak opsi yang terlalu sempit atau melenceng.',
};

export function evaluateExam(questions: QuestionItem[], answers: AnswerMap): IrtScoreResult {
  const evaluations: QuestionEvaluation[] = questions.map((q) => {
    const raw = answers[q.id] ?? '';
    const trimmed = raw.trim();
    if (!trimmed) {
      return {
        questionId: q.id,
        number: q.number,
        competency: q.competency,
        userAnswer: '',
        correctAnswer: q.correctAnswer,
        status: 'unanswered',
        difficulty: q.irtB,
        discrimination: q.irtA,
      };
    }
    const correct = isAnswerCorrect(q, trimmed);
    return {
      questionId: q.id,
      number: q.number,
      competency: q.competency,
      userAnswer: q.type === 'numeric' ? normalizeNumericAnswer(trimmed) : trimmed.toUpperCase(),
      correctAnswer: q.correctAnswer,
      status: correct ? 'correct' : 'incorrect',
      difficulty: q.irtB,
      discrimination: q.irtA,
    };
  });

  const correctCount = evaluations.filter((e) => e.status === 'correct').length;
  const incorrectCount = evaluations.filter((e) => e.status === 'incorrect').length;
  const unansweredCount = evaluations.filter((e) => e.status === 'unanswered').length;

  const responseVector = evaluations.map((e) => ({
    correct: e.status === 'correct',
    answered: e.status !== 'unanswered',
    a: e.discrimination,
    b: e.difficulty,
  }));

  const { theta, standardError } = estimateThetaEAP(responseVector);

  // Reference anchors for the current item bank so 0 right = 200 and all right = 800
  const allWrongTheta = estimateThetaEAP(
    questions.map((q) => ({ correct: false, answered: false, a: q.irtA, b: q.irtB }))
  ).theta;
  const allCorrectTheta = estimateThetaEAP(
    questions.map((q) => ({ correct: true, answered: true, a: q.irtA, b: q.irtB }))
  ).theta;

  const score = mapThetaToScore(
    theta,
    allWrongTheta,
    allCorrectTheta,
    correctCount + incorrectCount,
    correctCount
  );

  // Measure average difficulty bonus of correctly answered items vs bank average
  const bankAvgB =
    questions.reduce((acc, q) => acc + q.irtB, 0) / Math.max(questions.length, 1);
  const correctItems = evaluations.filter((e) => e.status === 'correct');
  const correctAvgB =
    correctItems.length > 0
      ? correctItems.reduce((acc, e) => acc + e.difficulty, 0) / correctItems.length
      : bankAvgB;
  const weightedDifficultyBonus = Number((correctAvgB - bankAvgB).toFixed(2));

  // Competency breakdown
  const grouped = new Map<CompetencyCategory, QuestionEvaluation[]>();
  for (const e of evaluations) {
    const existing = grouped.get(e.competency) ?? [];
    existing.push(e);
    grouped.set(e.competency, existing);
  }

  const competencies: CompetencyBreakdown[] = Array.from(grouped.entries()).map(
    ([competency, list]) => {
      const total = list.length;
      const correct = list.filter((i) => i.status === 'correct').length;
      const incorrect = list.filter((i) => i.status === 'incorrect').length;
      const unanswered = list.filter((i) => i.status === 'unanswered').length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
      const level =
        accuracy >= 75 ? 'Kuat' : accuracy >= 50 ? 'Perlu Penguatan' : 'Prioritas Utama';
      return {
        competency,
        total,
        correct,
        incorrect,
        unanswered,
        accuracy,
        level,
        recommendation: COMPETENCY_RECOMMENDATIONS[competency],
      };
    }
  );

  // Sort weakest first so student immediately sees priority areas
  competencies.sort((a, b) => a.accuracy - b.accuracy);

  const studyPriority =
    competencies.length > 0 && competencies[0].accuracy < 100
      ? competencies[0].competency
      : 'Pertahankan akurasi lintas kompetensi';

  let tierLabel = 'Fondasi Awal';
  let motivationMessage = RESULT_MOTIVATIONS.starter;
  if (score >= 700) {
    tierLabel = 'Sangat Unggul';
    motivationMessage = RESULT_MOTIVATIONS.elite;
  } else if (score >= 580) {
    tierLabel = 'Kompetitif';
    motivationMessage = RESULT_MOTIVATIONS.strong;
  } else if (score >= 440) {
    tierLabel = 'Berkembang';
    motivationMessage = RESULT_MOTIVATIONS.developing;
  }

  return {
    score,
    theta: Number(theta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    correctCount,
    incorrectCount,
    unansweredCount,
    totalQuestions: questions.length,
    weightedDifficultyBonus,
    evaluations,
    competencies,
    tierLabel,
    motivationMessage,
    studyPriority,
  };
}

/**
 * Clean UI markers and symbols before feeding text to Web Speech API so the
 * narrator never reads raw brackets, punctuation clutter, or bullet symbols.
 */
export function sanitizeForSpeech(rawText: string): string {
  return rawText
    .replace(/\[\.\.\.\]/g, ' titik-titik rumpang ')
    .replace(/[•·▸▹◆►]/g, ' ')
    .replace(/\s*\*\s*/g, ' ')
    .replace(/\((\d+)\)/g, 'kalimat $1, ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const ENGLISH_STOPWORDS = new Set([
  'the',
  'and',
  'with',
  'from',
  'that',
  'this',
  'which',
  'according',
  'passage',
  'author',
  'following',
  'would',
  'could',
  'should',
  'between',
  'however',
  'therefore',
  'because',
  'although',
]);

const INDONESIAN_STOPWORDS = new Set([
  'yang',
  'dan',
  'dengan',
  'dalam',
  'untuk',
  'pada',
  'adalah',
  'tidak',
  'bahwa',
  'kalimat',
  'paragraf',
  'teks',
  'berikut',
  'tersebut',
  'dapat',
  'karena',
  'sehingga',
  'namun',
  'sebagai',
  'dari',
]);

/**
 * Lightweight deterministic language detector for Web Speech API narration.
 * Chooses 'en-US' when English function words dominate, otherwise 'id-ID'.
 */
export function detectSpeechLanguage(text: string): 'id-ID' | 'en-US' {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let enHits = 0;
  let idHits = 0;
  for (const w of words) {
    if (ENGLISH_STOPWORDS.has(w)) enHits++;
    if (INDONESIAN_STOPWORDS.has(w)) idHits++;
  }

  return enHits > idHits && enHits >= 2 ? 'en-US' : 'id-ID';
}
