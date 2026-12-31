import { screen } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { CATEGORY_LOOK } from '../../src/components/scenes/Emblem';
import { SPORTS } from '../../src/data/catalog';
import { button, openApp, press, setUpApp, wait } from './helpers';

setUpApp();

test('every category has its own emblem and tile colour', () => {
  for (const s of SPORTS) {
    const looks = s.categories.map((c) => CATEGORY_LOOK[s.id][c.id]);
    expect(looks.every((l) => l?.art && l.face && l.edge)).toBe(true);
    expect(new Set(looks.map((l) => l.face)).size).toBe(looks.length);
  }
});

test.each(SPORTS.map((s) => [s.name, s] as const))('every %s tile opens its own difficulty screen', async (name, sport) => {
  await openApp({ name: 'Sam', stars: 0 });
  await press(name);
  for (const c of sport.categories) {
    await press(c.name);
    expect(screen.getByRole('header', { name: c.name })).toBeTruthy();
    expect(button(/^Easy/)).toBeTruthy();
    await press('Go back');
  }
});

test('with reduced motion on, tiles appear at full size straight away', async () => {
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
  await openApp({ name: 'Sam', stars: 0 });
  await press('Cricket');
  await wait(0);
  const { transform } = StyleSheet.flatten(button('BG Trophy').parent!.props.style);
  expect(transform).toEqual([{ scale: 1 }, { rotate: '0deg' }]);
});
