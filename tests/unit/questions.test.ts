import { DIFFICULTIES, SPORTS } from '../../src/data/catalog';
import { cricketQuestions } from '../../src/data/questions/cricket';
import { footballQuestions } from '../../src/data/questions/football';
import { QUESTIONS_PER_QUIZ } from '../../src/game/quiz';

const bank = { cricket: cricketQuestions, football: footballQuestions };

test('every category and difficulty can fill a quiz with valid questions', () => {
  const seen = new Set<string>();
  const problems: string[] = [];
  for (const s of SPORTS)
    for (const c of s.categories)
      for (const d of DIFFICULTIES) {
        const where = `${s.id}/${c.id}/${d.id}`;
        const list = bank[s.id][c.id]?.[d.id] ?? [];
        if (list.length < QUESTIONS_PER_QUIZ) problems.push(`${where} has ${list.length} questions`);
        for (const [text, ...options] of list) {
          if (new Set(options).size !== 4) problems.push(`${where}: repeated option in "${text}"`);
          const key = `${s.id}/${c.id}/${text}`;
          if (seen.has(key)) problems.push(`${where}: duplicate "${text}"`);
          seen.add(key);
        }
      }
  expect(problems).toEqual([]);
});
