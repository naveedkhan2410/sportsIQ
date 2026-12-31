import type { Difficulty, SportId } from '../data/catalog';
import { QUESTION_BANK } from '../data/questions';
import type { RawQuestion } from '../data/questions/types';

/** The only place the app reads questions from. Async so a Supabase query can replace the body. */
export async function getQuestions(
  sport: SportId,
  categoryId: string,
  difficulty: Difficulty,
): Promise<readonly RawQuestion[]> {
  return QUESTION_BANK[sport][categoryId]?.[difficulty] ?? [];
}
