import { categoriesOf, DIFFICULTIES, findTeam, SPORTS, topicsOf } from '../../src/data/catalog';
import { QUESTION_BANK } from '../../src/data/questions';
import { QUESTIONS_PER_QUIZ } from '../../src/game/quiz';

test('every category, team and difficulty can fill a quiz with valid questions', () => {
  const problems: string[] = [];
  for (const s of SPORTS)
    for (const t of topicsOf(s)) {
      const seen = new Set<string>();
      for (const d of DIFFICULTIES) {
        const where = `${s.id}/${t.id}/${d.id}`;
        const list = QUESTION_BANK[s.id][t.id]?.[d.id] ?? [];
        if (list.length < QUESTIONS_PER_QUIZ) problems.push(`${where} has ${list.length} questions`);
        for (const [text, ...options] of list) {
          if (new Set(options).size !== 4) problems.push(`${where}: repeated option in "${text}"`);
          if (seen.has(text)) problems.push(`${where}: duplicate "${text}"`);
          seen.add(text);
        }
      }
    }
  expect(problems).toEqual([]);
});

test('no questions are left without a tile to reach them', () => {
  for (const s of SPORTS)
    expect(Object.keys(QUESTION_BANK[s.id]).sort()).toEqual(topicsOf(s).map((t) => t.id).sort());
});

test('team and category ids are unique within a sport', () => {
  for (const s of SPORTS) {
    const ids = categoriesOf(s).flatMap((c) => [c.id, ...(c.teams ?? []).map((t) => t.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  }
});

test('Ashes and BG Trophy questions now live in Tests', () => {
  const text = Object.values(QUESTION_BANK.cricket.test).flat().map((q) => q[0]).join('\n');
  expect(text).toContain('Bodyline');
  expect(text).toContain('Border–Gavaskar');
  expect(categoriesOf(SPORTS[0]).map((c) => c.id)).not.toEqual(expect.arrayContaining(['ashes']));
  expect(categoriesOf(SPORTS[0]).map((c) => c.id)).not.toEqual(expect.arrayContaining(['bgt']));
});

test('findTeam finds a team only in its own sport', () => {
  expect(findTeam('cricket', 'team-ind')?.team.name).toBe('India');
  expect(findTeam('football', 'team-ind')).toBeNull();
  expect(findTeam('cricket', 'odi')).toBeNull();
  expect(findTeam('hockey', 'team-ind')).toBeNull();
});
