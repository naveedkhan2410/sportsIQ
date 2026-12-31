import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ground } from '../components/scenes/Ground';
import { PlayScene } from '../components/scenes/PlayScene';
import { StarTotal } from '../components/ui/Screen';
import { SPORTS, type SportId } from '../data/catalog';
import { color, font } from '../theme';

/** The screen is split between the grounds: tap the one you want to walk onto. */
type Props = { name?: string; stars: number; onPick: (sport: SportId) => void };

export function SportScreen({ name, stars, onPick }: Props) {
  const inset = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <View style={[styles.bar, { paddingTop: inset.top + 10 }]}>
        <Text style={styles.hello} numberOfLines={1} accessibilityRole="header">{name ? `Pick your sport, ${name}` : 'Pick your sport'}</Text>
        <StarTotal stars={stars} />
      </View>
      {SPORTS.map((s, i) => (
        <Pressable
          key={s.id}
          accessibilityRole="button"
          accessibilityLabel={s.name}
          onPress={() => onPick(s.id)}
          style={({ pressed }) => [
            styles.half,
            i === SPORTS.length - 1 && { paddingBottom: inset.bottom },
            pressed && { opacity: 0.8 },
          ]}
        >
          <Ground sport={s.id} />
          <PlayScene sport={s.id} play="ready" />
          <Text style={styles.name}>{s.name}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: color.ink,
    paddingHorizontal: 20, paddingBottom: 14,
  },
  hello: { flex: 1, fontFamily: font.bold, fontSize: 18, color: color.chalk },
  half: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, overflow: 'hidden' },
  name: { fontFamily: font.display, fontSize: 50, color: color.chalk },
});
