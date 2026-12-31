import AsyncStorage from '@react-native-async-storage/async-storage';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { BackHandler } from 'react-native';
import App from '../../src/App';
import { QUESTION_BANK } from '../../src/data/questions';
import type { RawQuestion } from '../../src/data/questions/types';

export const KEY = 'sportsiq.player.v1';
export const EASY = QUESTION_BANK.cricket.generic.easy;
export const HIGH = QUESTION_BANK.cricket.generic.high;
const ALL = Object.values(QUESTION_BANK.cricket.generic).flat();

type BackPress = Parameters<typeof BackHandler.addEventListener>[1];
let backHandlers: BackPress[] = [];

export function setUpApp() {
  beforeEach(async () => {
    jest.useFakeTimers();
    await AsyncStorage.clear();
    backHandlers = [];
    jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_, handler) => {
      backHandlers.push(handler);
      return { remove: () => { backHandlers = backHandlers.filter((h) => h !== handler); } };
    });
  });
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });
}

export const wait = (ms: number) => act(async () => { await jest.advanceTimersByTimeAsync(ms); });
export const button = (name: string | RegExp) => screen.getByRole('button', { name });
export const press = async (name: string | RegExp) => { await fireEvent.press(button(name)); await wait(0); };
export const tab = async (name: string) => { await fireEvent.press(screen.getByRole('tab', { name })); await wait(0); };
/** Presses the phone's back button. Returns whether the app handled it. */
export const phoneBack = async () => {
  let handled: unknown;
  await act(async () => { handled = backHandlers.at(-1)?.({} as Parameters<BackPress>[0]); });
  return handled;
};

export async function openApp(player?: { name: string; stars: number; team?: { sport: string; id: string } }) {
  if (player) await AsyncStorage.setItem(KEY, JSON.stringify(player));
  await render(<App />);
  await wait(0);
}
export async function openDifficulty() {
  await press('Cricket');
  await press('Generic');
}
export const savedPlayer = async () => JSON.parse((await AsyncStorage.getItem(KEY)) ?? 'null');
export const currentQuestion = (from: RawQuestion[] = ALL): RawQuestion => from.find((q) => screen.queryByText(q[0]))!;
export async function answer(right: boolean, from?: RawQuestion[]) {
  const q = currentQuestion(from);
  await press(right ? q[1] : q[2]);
  await wait(1300);
}
