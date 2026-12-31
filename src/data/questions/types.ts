import type { Difficulty } from '../catalog';

/** [question, correct answer, wrong, wrong, wrong]. Options are shuffled when a quiz is built. */
export type RawQuestion = readonly [string, string, string, string, string];
/** Questions for one sport, by category or team id and then difficulty. */
export type SportQuestions = Record<string, Record<Difficulty, RawQuestion[]>>;
