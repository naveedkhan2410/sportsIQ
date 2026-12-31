import { screen } from '@testing-library/react-native';
import { QUESTION_BANK } from '../../src/data/questions';
import { answer, button, openApp, openDifficulty, phoneBack, press, savedPlayer, setUpApp } from './helpers';

setUpApp();
const sam = { name: 'Sam', stars: 0 };
const INDIA = QUESTION_BANK.cricket['team-ind'].easy;

async function playIndia(answers = 5) {
  await press('Cricket');
  await press('Teams');
  await press('India');
  await press(/^Easy/);
  for (let i = 0; i < answers; i++) await answer(true, INDIA);
}

test('finishing a team quiz adds a one-tap shortcut that survives a restart', async () => {
  await openApp(sam);
  expect(screen.queryByRole('button', { name: /^Play / })).toBeNull();
  await playIndia();
  expect(await savedPlayer()).toEqual({ name: 'Sam', stars: 5, team: { sport: 'cricket', id: 'team-ind' } });
  await screen.unmount();
  await openApp();
  await press('Play India');
  expect(screen.getByRole('header', { name: 'India' })).toBeTruthy();
  await phoneBack();
  expect(button('Football')).toBeTruthy();
});

test('the shortcut plays its own sport, even after another sport was opened', async () => {
  await openApp({ ...sam, team: { sport: 'football', id: 'epl-ars' } });
  await press('Cricket');
  await press('Go back');
  await press('Play Arsenal');
  await press(/^Easy/);
  await answer(true, QUESTION_BANK.football['epl-ars'].easy);
  expect(screen.getByRole('header', { name: 'Arsenal' })).toBeTruthy();
});

test('leaving a team quiz early does not change the shortcut', async () => {
  await openApp({ ...sam, team: { sport: 'cricket', id: 'team-pak' } });
  await playIndia(1);
  await press('Go back');
  expect((await savedPlayer()).team.id).toBe('team-pak');
});

test('a quiz on a whole category keeps the shortcut', async () => {
  const team = { sport: 'cricket', id: 'team-pak' };
  await openApp({ ...sam, team });
  await openDifficulty();
  await press(/^Easy/);
  for (let i = 0; i < 5; i++) await answer(true);
  expect((await savedPlayer()).team).toEqual(team);
});

test('a saved team that no longer exists is ignored', async () => {
  await openApp({ ...sam, team: { sport: 'cricket', id: 'team-gone' } });
  expect(screen.queryByRole('button', { name: /^Play / })).toBeNull();
  expect(button('Cricket')).toBeTruthy();
});
