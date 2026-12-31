import { StyleSheet, View } from 'react-native';
import { color } from '../../theme';

export type Mark = 'right' | 'wrong' | 'now' | 'next';

/** Like a shoot-out scoreboard: one marker per question. */
export function Scoreline({ marks, size = 18 }: { marks: Mark[]; size?: number }) {
  const label = marks.map((m, i) => `Question ${i + 1} ${m === 'now' ? 'current' : m === 'next' ? 'to come' : m}`).join(', ');
  return (
    <View style={styles.row} accessible accessibilityLabel={label}>
      {marks.map((m, i) => (
        <View key={i} style={[{ width: size, height: size, borderRadius: size / 2 }, styles[m]]}>
          {m === 'wrong' && <View style={[styles.slash, { width: size * 0.6 }]} />}
        </View>
      ))}
    </View>
  );
}

const base = { alignItems: 'center', justifyContent: 'center' } as const;
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 9 },
  right: { ...base, backgroundColor: color.right },
  wrong: { ...base, backgroundColor: color.wrong },
  now: { ...base, borderWidth: 3, borderColor: color.sun },
  next: { ...base, borderWidth: 2, borderColor: color.chalk, opacity: 0.5 },
  slash: { height: 3, borderRadius: 2, backgroundColor: color.ink },
});
