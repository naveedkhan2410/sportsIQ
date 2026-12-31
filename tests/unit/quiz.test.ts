import { cricketQuestions } from '../../src/data/questions/cricket';
import { footballQuestions } from '../../src/data/questions/football';
import { buildQuiz, countCorrect, fillTimedOut } from '../../src/game/quiz';

test('shuffling keeps the correct answer pointed at', () => {
  const raw = cricketQuestions.generic.easy;
  for (let i = 0; i < 200; i++)
    for (const q of buildQuiz(raw)) {
      expect(q.options[q.correctIndex]).toBe(raw.find((r) => r[0] === q.text)![1]);
      expect(q.options).toHaveLength(4);
    }
});

test('timeout marks the unanswered questions wrong and keeps earlier answers', () => {
  const quiz = buildQuiz(footballQuestions.epl.high);
  const answers = fillTimedOut(quiz, [quiz[0].correctIndex, quiz[1].correctIndex]);
  expect(answers.slice(2)).toEqual([null, null, null]);
  expect(countCorrect(quiz, answers)).toBe(2);
});
