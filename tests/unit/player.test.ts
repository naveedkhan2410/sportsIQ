import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadPlayer, savePlayer } from '../../src/services/player';

beforeEach(() => AsyncStorage.clear());

test('a saved player is read back with the same name and stars', async () => {
  await savePlayer({ name: 'Sam', stars: 42 });
  expect(await loadPlayer()).toEqual({ name: 'Sam', stars: 42 });
});

test('no saved player gives null', async () => {
  expect(await loadPlayer()).toBeNull();
});

test('a failed read throws instead of looking like a new player', async () => {
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error('disk busy'));
  await expect(loadPlayer()).rejects.toThrow('disk busy');
});
