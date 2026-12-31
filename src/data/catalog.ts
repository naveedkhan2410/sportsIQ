export type SportId = 'cricket' | 'football';
export type Difficulty = 'easy' | 'medium' | 'high';

export type Category = { id: string; name: string };
export type Sport = { id: SportId; name: string; categories: Category[] };

// To add a sport: extend SportId, add it here, then give it a theme (src/theme.ts),
// a play animation (src/components/scenes/PlayScene.tsx), a tile for each category
// (src/components/scenes/Emblem.tsx) and questions (src/data/questions/).
export const SPORTS: Sport[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    categories: [
      { id: 'generic', name: 'Generic' },
      { id: 'odi', name: 'ODIs' },
      { id: 't20i', name: 'T20I' },
      { id: 'test', name: 'Test Matches' },
      { id: 'ipl', name: 'IPL' },
      { id: 'bbl', name: 'BBL' },
      { id: 'psl', name: 'PSL' },
      { id: 'ashes', name: 'Ashes' },
      { id: 'bgt', name: 'BG Trophy' },
    ],
  },
  {
    id: 'football',
    name: 'Football',
    categories: [
      { id: 'generic', name: 'Generic' },
      { id: 'international', name: 'International Tournaments' },
      { id: 'laliga', name: 'La Liga' },
      { id: 'ucl', name: 'Champions League' },
      { id: 'epl', name: 'EPL' },
    ],
  },
];

export const DIFFICULTIES: { id: Difficulty; name: string; stars: number }[] = [
  { id: 'easy', name: 'Easy', stars: 1 },
  { id: 'medium', name: 'Medium', stars: 2 },
  { id: 'high', name: 'High', stars: 3 },
];
