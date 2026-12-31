import type { SportId } from './data/catalog';

export const color = {
  ink: '#14262B',
  chalk: '#F6F8EF',
  chalkDim: '#D3E0D8',
  sun: '#FFCB47',
  sunEdge: '#C08A12',
  right: '#7BD389',
  rightEdge: '#3F9450',
  wrong: '#FF8A7A',
  wrongEdge: '#B94A3B',
};

export type SportTheme = { ground: string; stripe: string; edge: string; line: string };

export const sportTheme: Record<SportId, SportTheme> = {
  cricket: { ground: '#2B4C86', stripe: '#315593', edge: '#1B3464', line: '#7D9BCB' },
  football: { ground: '#1F6650', stripe: '#257259', edge: '#124536', line: '#7DB8A2' },
};

export const font = {
  display: 'LilitaOne_400Regular',
  body: 'Figtree_500Medium',
  bold: 'Figtree_700Bold',
};
