import type { SportId } from '../catalog';
import { cricketQuestions } from './cricket';
import { cricketNationQuestions } from './cricketNations';
import { footballQuestions } from './football';
import { footballClubQuestions } from './footballClubs';
import { iplTeamQuestions } from './iplTeams';
import type { SportQuestions } from './types';

// Sample questions for the version without a database. Supabase will replace this folder.
export const QUESTION_BANK: Record<SportId, SportQuestions> = {
  cricket: { ...cricketQuestions, ...cricketNationQuestions, ...iplTeamQuestions },
  football: { ...footballQuestions, ...footballClubQuestions },
};
