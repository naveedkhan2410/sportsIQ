import { screen } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { CATEGORY_LOOK } from '../../src/components/scenes/Emblem';
import { categoriesOf, SPORTS } from '../../src/data/catalog';
import { button, openApp, phoneBack, press, setUpApp, tab, wait } from './helpers';

setUpApp();
const sam = { name: 'Sam', stars: 0 };
const header = (name: string) => screen.getByRole('header', { name });

test('every category has its own emblem and tile colour', () => {
  for (const s of SPORTS) {
    const looks = categoriesOf(s).map((c) => CATEGORY_LOOK[s.id][c.id]);
    expect(looks.every((l) => l?.art && l.face && l.edge)).toBe(true);
    expect(new Set(looks.map((l) => l.face)).size).toBe(looks.length);
  }
});

test('International and Leagues tabs show only their own categories', async () => {
  await openApp(sam);
  await press('Cricket');
  expect(button('Tests')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'IPL' })).toBeNull();
  await tab('Leagues');
  expect(button('IPL')).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Tests' })).toBeNull();
  expect(button('Generic')).toBeTruthy();
  for (const gone of ['Ashes', 'BG Trophy']) expect(screen.queryByRole('button', { name: gone })).toBeNull();
});

test.each(SPORTS.map((s) => [s.name, s] as const))('every %s tile and team opens its own quiz', async (name, sport) => {
  await openApp(sam);
  await press(name);
  for (const g of sport.groups) {
    await tab(g.name);
    for (const c of g.categories) {
      await press(c.name);
      for (const t of [...(c.all ? [{ name: c.all, title: c.name }] : []), ...(c.teams ?? []).map((x) => ({ name: x.name, title: x.name }))]) {
        await press(t.name);
        expect(header(t.title)).toBeTruthy();
        expect(button(/^Easy/)).toBeTruthy();
        await press('Go back');
      }
      expect(header(c.name)).toBeTruthy();
      if (!c.teams) expect(button(/^Easy/)).toBeTruthy();
      await press('Go back');
    }
  }
}, 60_000);

test('going back from a team returns to its list, then to the same tab', async () => {
  await openApp(sam);
  await press('Cricket');
  await tab('Leagues');
  await press('IPL');
  await press('Mumbai Indians');
  await phoneBack();
  expect(button('Chennai Super Kings')).toBeTruthy();
  await phoneBack();
  expect(screen.getByRole('tab', { name: 'Leagues', selected: true })).toBeTruthy();
  expect(button('BBL')).toBeTruthy();
});

test('with reduced motion on, tiles appear at full size straight away', async () => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
  await openApp(sam);
  await press('Cricket');
  await wait(0);
  const { transform } = StyleSheet.flatten(button('ODIs').parent!.props.style);
  expect(transform).toEqual([{ scale: 1 }, { rotate: '0deg' }]);
});
