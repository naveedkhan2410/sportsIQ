import { fireEvent, screen } from '@testing-library/react-native';
import { answer, button, currentQuestion, openApp, openDifficulty, phoneBack, press, savedPlayer, setUpApp, wait } from './helpers';

setUpApp();
const sam = { name: 'Sam', stars: 10 };

test('the name is asked once, just before the first quiz', async () => {
  await openApp();
  expect(screen.getByText('Pick your sport')).toBeTruthy();
  await openDifficulty();
  await press(/^Easy/);
  await fireEvent.changeText(screen.getByLabelText('Your name'), '  Sam ');
  await press('Start quiz');
  expect(await savedPlayer()).toEqual({ name: 'Sam', stars: 0 });
  for (let i = 0; i < 5; i++) await answer(true);
  await press('Play again');
  expect(screen.queryByLabelText('Your name')).toBeNull();
  expect(currentQuestion()).toBeTruthy();
});

test.each([['Easy', 1], ['Medium', 2], ['High', 3]])('%s pays %i per correct answer and saves the total', async (level, each) => {
  await openApp(sam);
  await openDifficulty();
  await press(new RegExp(`^${level}`));
  for (const right of [true, false, true, true, false]) await answer(right);
  expect(screen.getByText('3 of 5 correct')).toBeTruthy();
  expect(screen.getByText(`+${3 * each}`)).toBeTruthy();
  expect(await savedPlayer()).toEqual({ name: 'Sam', stars: 10 + 3 * each });
});

test('the 30 seconds cover the whole quiz and unanswered questions are wrong', async () => {
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  await wait(20_000);
  await answer(true);
  await wait(9_000);
  expect(screen.queryByText("Time's up")).toBeNull();
  await wait(1_200);
  expect(screen.getByText("Time's up")).toBeTruthy();
  expect(screen.getByText('1 of 5 correct')).toBeTruthy();
  expect(await savedPlayer()).toEqual({ name: 'Sam', stars: 11 });
});

test('a second tap on an answer changes nothing', async () => {
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  const [, right, wrong] = currentQuestion();
  const second = button(wrong);
  await fireEvent.press(button(right));
  await fireEvent.press(second);
  await wait(1300);
  for (let i = 0; i < 4; i++) await answer(false);
  expect(screen.getByText('1 of 5 correct')).toBeTruthy();
});

test("the phone's back button steps back, then leaves the app from the first screen", async () => {
  await openApp(sam);
  await openDifficulty();
  await press(/^Easy/);
  expect(await phoneBack()).toBe(true);
  expect(button(/^Easy/)).toBeTruthy();
  expect(await phoneBack()).toBe(true);
  expect(button('Tests')).toBeTruthy();
  expect(await phoneBack()).toBe(true);
  expect(button('Football')).toBeTruthy();
  expect(await phoneBack()).toBe(false);
});

test('leaving a quiz awards no stars', async () => {
  await openApp(sam);
  await openDifficulty();
  await press(/^High/);
  await answer(true);
  await press('Go back');
  await wait(40_000);
  expect(button(/^Easy/)).toBeTruthy();
  expect(await savedPlayer()).toEqual(sam);
});
