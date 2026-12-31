import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SportId } from '../data/catalog';

/** team is the last team the player finished a quiz on, offered as a shortcut on the first screen. */
export type Player = { name: string; stars: number; team?: { sport: SportId; id: string } };
const KEY = 'sportsiq.player.v1';

/**
 * Returns null only when no player is saved. A failed read throws, so the caller can never
 * mistake it for a new player and save zero stars over the real total.
 */
export async function loadPlayer(): Promise<Player | null> {
  const saved = await AsyncStorage.getItem(KEY);
  if (!saved) return null;
  try {
    const p = JSON.parse(saved);
    return typeof p?.name === 'string' && typeof p?.stars === 'number' ? p : null;
  } catch {
    return null; // Unreadable data cannot be recovered.
  }
}

export async function savePlayer(player: Player): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(player));
  } catch (e) {
    console.warn('Could not save player', e);
  }
}
