import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectSpeechLanguage,
  evaluateExam,
  isAnswerCorrect,
  normalizeNumericAnswer,
  sanitizeForSpeech,
} from './irt';
import { QUESTION_GROUPS, QUESTIONS } from '../data/questions';
import { AnswerMap } from '../types/exam';

test('PDF fidelity: exact count of 20 questions, 7 groups, 2 numeric items (No. 2 and 6)', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(QUESTION_GROUPS.length, 7);

  const groupedNumbers = QUESTION_GROUPS.flatMap((g) => g.questionNumbers);
  assert.deepEqual(
    groupedNumbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  const numericQuestions = QUESTIONS.filter((q) => q.type === 'numeric').map((q) => q.number);
  assert.deepEqual(numericQuestions, [2, 6]);

  // Ensure every question has both formal and gacor explanation arrays
  for (const q of QUESTIONS) {
    assert.ok(q.explanation.formal.length >= 2, `Q${q.number} missing formal explanation`);
    assert.ok(q.explanation.gacor.length >= 2, `Q${q.number} missing gacor strategy`);
    assert.ok(q.correctAnswer.length > 0, `Q${q.number} missing correct answer`);
  }
});

test('numeric answer normalization handles spaces and leading zeros cleanly', () => {
  assert.equal(normalizeNumericAnswer(' 012 '), '12');
  assert.equal(normalizeNumericAnswer('9.'), '9');
  assert.equal(normalizeNumericAnswer('12'), '12');

  const q2 = QUESTIONS.find((q) => q.number === 2)!;
  assert.equal(isAnswerCorrect(q2, ' 012 '), true);
  assert.equal(isAnswerCorrect(q2, '10'), false);
  assert.equal(isAnswerCorrect(q2, ''), false);
});

test('IRT 2PL scoring spans exactly 200 (all unanswered/wrong) to 800 (all correct)', () => {
  const emptyRes = evaluateExam(QUESTIONS, {});
  assert.equal(emptyRes.score, 200);
  assert.equal(emptyRes.unansweredCount, 20);
  assert.equal(emptyRes.correctCount, 0);

  const allCorrectAnswers: AnswerMap = {};
  for (const q of QUESTIONS) {
    allCorrectAnswers[q.id] = q.correctAnswer;
  }
  const perfectRes = evaluateExam(QUESTIONS, allCorrectAnswers);
  assert.equal(perfectRes.score, 800);
  assert.equal(perfectRes.correctCount, 20);
  assert.equal(perfectRes.incorrectCount, 0);
  assert.equal(perfectRes.unansweredCount, 0);
});

test('IRT rewards solving harder/high-discrimination items over easier items for identical raw count', () => {
  const sortedByDifficulty = [...QUESTIONS].sort((a, b) => a.irtB - b.irtB);
  const easySix: AnswerMap = {};
  const hardSix: AnswerMap = {};

  for (const q of sortedByDifficulty.slice(0, 6)) {
    easySix[q.id] = q.correctAnswer;
  }
  for (const q of sortedByDifficulty.slice(-6)) {
    hardSix[q.id] = q.correctAnswer;
  }

  const easyEval = evaluateExam(QUESTIONS, easySix);
  const hardEval = evaluateExam(QUESTIONS, hardSix);

  assert.equal(easyEval.correctCount, 6);
  assert.equal(hardEval.correctCount, 6);
  assert.ok(
    hardEval.theta >= easyEval.theta && hardEval.score > easyEval.score,
    `Expected harder items (${hardEval.score}) to beat easier items (${easyEval.score})`
  );
});

test('speech language detection distinguishes Indonesian and English text', () => {
  assert.equal(
    detectSpeechLanguage('Bacalah paragraf berikut dengan saksama untuk menjawab soal nomor satu.'),
    'id-ID'
  );
  assert.equal(
    detectSpeechLanguage(
      'According to the passage, which of the following statements would the author agree with?'
    ),
    'en-US'
  );
});

test('speech sanitizer strips blank markers and UI bullets cleanly', () => {
  const cleaned = sanitizeForSpeech('• Kalimat (3) ketika tanah kering, [...]');
  assert.ok(!cleaned.includes('•'));
  assert.ok(!cleaned.includes('[...]'));
  assert.ok(cleaned.includes('titik-titik rumpang'));
});
