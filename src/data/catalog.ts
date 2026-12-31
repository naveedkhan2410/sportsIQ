import { CRICKET_NATIONS, EPL_CLUBS, IPL_TEAMS, LA_LIGA_CLUBS, type Team } from './teams';

export type SportId = 'cricket' | 'football';
export type Difficulty = 'easy' | 'medium' | 'high';

/** Anything a quiz can be about: a category such as ODIs, or a team. */
export type Topic = { id: string; name: string };
export type Category = Topic & {
  /** Tapping the category opens this list instead of a quiz. */
  teams?: Team[];
  /** Label for a quiz on the whole category, shown above its teams. Without it, only teams can be played. */
  all?: string;
};
export type Group = { id: 'international' | 'leagues'; name: string; categories: Category[] };
export type Sport = { id: SportId; name: string; generic: Category; groups: Group[] };

// To add a sport: extend SportId, add it here, then give it a theme (src/theme.ts),
// a play animation (src/components/scenes/PlayScene.tsx), a tile for each category
// (src/components/scenes/Emblem.tsx) and questions (src/data/questions/).
// To add a team: add it to src/data/teams.ts and give it questions.
export const SPORTS: Sport[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    generic: { id: 'generic', name: 'Generic' },
    groups: [
      {
        id: 'international',
        name: 'International',
        categories: [
          { id: 'test', name: 'Tests' },
          { id: 'odi', name: 'ODIs' },
          { id: 't20i', name: 'T20Is' },
          { id: 'teams', name: 'Teams', teams: CRICKET_NATIONS },
        ],
      },
      {
        id: 'leagues',
        name: 'Leagues',
        categories: [
          { id: 'ipl', name: 'IPL', teams: IPL_TEAMS, all: 'All IPL' },
          { id: 'bbl', name: 'BBL' },
          { id: 'psl', name: 'PSL' },
        ],
      },
    ],
  },
  {
    id: 'football',
    name: 'Football',
    generic: { id: 'generic', name: 'Generic' },
    groups: [
      {
        id: 'international',
        name: 'International',
        categories: [
          { id: 'worldcup', name: 'World Cup' },
          { id: 'euros', name: 'Euros' },
          { id: 'copa', name: 'Copa América' },
        ],
      },
      {
        id: 'leagues',
        name: 'Leagues',
        categories: [
          { id: 'epl', name: 'EPL', teams: EPL_CLUBS, all: 'All EPL' },
          { id: 'laliga', name: 'La Liga', teams: LA_LIGA_CLUBS, all: 'All La Liga' },
          { id: 'ucl', name: 'Champions League' },
        ],
      },
    ],
  },
];

export const DIFFICULTIES: { id: Difficulty; name: string; stars: number }[] = [
  { id: 'easy', name: 'Easy', stars: 1 },
  { id: 'medium', name: 'Medium', stars: 2 },
  { id: 'high', name: 'High', stars: 3 },
];

export const categoriesOf = (sport: Sport): Category[] => [sport.generic, ...sport.groups.flatMap((g) => g.categories)];

/** Every quiz a sport offers: its categories, except team-only lists, then its teams. */
export const topicsOf = (sport: Sport): Topic[] =>
  categoriesOf(sport).flatMap((c) => [...(c.teams && !c.all ? [] : [c]), ...(c.teams ?? [])]);

export function findTeam(sportId: string, teamId: string): { sport: Sport; team: Team } | null {
  const sport = SPORTS.find((s) => s.id === sportId);
  const team = sport && categoriesOf(sport).flatMap((c) => c.teams ?? []).find((t) => t.id === teamId);
  return sport && team ? { sport, team } : null;
}
