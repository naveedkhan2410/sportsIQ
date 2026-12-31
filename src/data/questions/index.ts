import type { SportId } from '../catalog';
import { cricketQuestions } from './cricket';
import { footballQuestions } from './football';
import type { SportQuestions } from './types';

// Sample questions for the version without a database. Supabase will replace this folder.
export const QUESTION_BANK: Record<SportId, SportQuestions> = {
  cricket: cricketQuestions,
  football: footballQuestions,
};
