import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, screen } from '@testing-library/react-native';
import type { RawQuestion } from '../../src/data/questions/types';
import { getQuestions } from '../../src/services/questions';
import { answer, button, currentQuestion, EASY, HIGH, KEY, openApp, openDifficulty, press, savedPlayer, setUpApp, wait } from './helpers';

jest.mock('../../src/services/questions');
const load = jest.mocked(getQuestions);

setUpApp();
beforeEach(() => { load.mockReset(); load.mockResolvedValue(EASY); });
const sam = { name: 'Sam', stars: 120 };

/** A request that finishes only when the test says so. */
function slowRequest() {
  let resolve!: (q: readonly RawQuestion[]) => void;
  load.mockImplementationOnce(() => new Promise((r) => { resolve = r; }));
  return (q: readonly RawQuestion[]) => act(async () => { resolve(q); });
}

test('a failed read never overwrites saved stars, and trying again brings them back', async () => {
  await AsyncStorage.setItem(KEY, JSON.stringify(sam));
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk busy'));
  await openApp();
  expect(screen.getByText(/couldn't be read/)).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Cricket' })).toBeNull();
  await press('Try again');
  expect(screen.getByText('Pick your sport, Sam')).toBeTruthy();
  expect(await savedPlayer()).toEqual(sam);
});

test('offline shows a message, and trying again starts the quiz', async () => {
  load.mockRejectedValueOnce(new Error('Network request failed'));
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  expect(screen.getByText(/didn't load/)).toBeTruthy();
  await press('Try again');
  expect(currentQuestion()).toBeTruthy();
});

test.each([0, 4])('%i questions shows a message instead of crashing', async (count) => {
  load.mockResolvedValueOnce(EASY.slice(0, count));
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  expect(screen.getByText(/doesn't have enough questions/)).toBeTruthy();
  await press('Change category');
  expect(button('Tests')).toBeTruthy();
});

test('a slow load says so, and going back cancels it', async () => {
  const arrive = slowRequest();
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  await wait(400);
  expect(screen.getByText('Getting your questions')).toBeTruthy();
  await press('Go back');
  await arrive(EASY);
  expect(button(/^Easy/)).toBeTruthy();
  expect(currentQuestion()).toBeUndefined();
});

test('late questions from an earlier choice are ignored and stars match the quiz played', async () => {
  const highArrives = slowRequest();
  const easyArrives = slowRequest();
  await openApp(sam);
  await openDifficulty();
  await press(/^High/);
  await press('Go back');
  await press(/^Easy/);
  await easyArrives(EASY);
  const first = currentQuestion();
  await highArrives(HIGH);
  expect(currentQuestion()).toBe(first);
  for (let i = 0; i < 5; i++) await answer(true);
  expect(await savedPlayer()).toEqual({ name: 'Sam', stars: 125 });
});

test('a double tap on a difficulty starts one quiz', async () => {
  await openApp(sam);
  await openDifficulty();
  const easy = button(/^Easy/);
  await act(async () => { fireEvent.press(easy); fireEvent.press(easy); });
  await wait(0);
  const first = currentQuestion();
  await wait(1000);
  expect(currentQuestion()).toBe(first);
});

test('a failed save does not stop the game', async () => {
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error('disk full'));
  for (let i = 0; i < 5; i++) await answer(true);
  expect(screen.getByText('5 of 5 correct')).toBeTruthy();
  expect(screen.getByLabelText('125 stars')).toBeTruthy();
});
