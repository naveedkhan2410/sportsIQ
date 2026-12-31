export const QUESTIONS_PER_QUIZ = 5;
export const QUIZ_SECONDS = 30;

export type Question = { text: string; options: string[]; correctIndex: number };
/** null means the clock ran out before the question was answered. */
export type Answer = number | null;
type Raw = readonly [string, string, string, string, string];

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function buildQuiz(raw: readonly Raw[], random: () => number = Math.random): Question[] {
  return shuffle(raw, random)
    .slice(0, QUESTIONS_PER_QUIZ)
    .map(([text, correct, ...wrong]) => {
      const options = shuffle([correct, ...wrong], random);
      return { text, options, correctIndex: options.indexOf(correct) };
    });
}

export function isCorrect(question: Question, answer: Answer | undefined): boolean {
  return answer === question.correctIndex;
}

/** When time is up, every question without an answer counts as wrong. */
export function fillTimedOut(questions: readonly Question[], answers: readonly Answer[]): Answer[] {
  return questions.map((_, i) => answers[i] ?? null);
}

export function countCorrect(questions: readonly Question[], answers: readonly Answer[]): number {
  return questions.filter((q, i) => isCorrect(q, answers[i])).length;
}
