import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { CATEGORY_LOOK, Emblem } from '../components/scenes/Emblem';
import { Screen } from '../components/ui/Screen';
import { SinkButton } from '../components/ui/SinkButton';
import { useReduceMotion } from '../components/useReduceMotion';
import type { Category, Sport, SportId } from '../data/catalog';
import { color, font, sportTheme } from '../theme';

type Props = { sport: Sport; stars: number; onBack: () => void; onPick: (c: Category) => void };

/** Like a level select: the first category gets the wide tile, the rest sit in pairs. */
export function CategoryScreen({ sport, stars, onBack, onPick }: Props) {
  return (
    <Screen sport={sport.id} title={sport.name} onBack={onBack} stars={stars}>
      <View style={styles.grid}>
        {sport.categories.map((c, i) => (
          <Tile key={c.id} sport={sport.id} category={c} order={i} wide={i === 0} onPress={() => onPick(c)} />
        ))}
      </View>
    </Screen>
  );
}

type TileProps = { sport: SportId; category: Category; order: number; wide: boolean; onPress: () => void };

function Tile({ sport, category, order, wide, onPress }: TileProps) {
  const still = useReduceMotion();
  const pop = useRef(new Animated.Value(still ? 1 : 0)).current;
  useEffect(() => {
    if (still) { pop.setValue(1); return; }
    const run = Animated.spring(pop, { toValue: 1, delay: order * 45, friction: 6, tension: 90, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [still, order, pop]);

  const look = CATEGORY_LOOK[sport][category.id];
  const tilt = pop.interpolate({ inputRange: [0, 1], outputRange: [order % 2 ? '10deg' : '-10deg', '0deg'] });
  return (
    <Animated.View style={[wide ? styles.wide : styles.half, { transform: [{ scale: pop }, { rotate: tilt }] }]}>
      <SinkButton
        label={category.name}
        onPress={onPress}
        face={look?.face ?? color.chalk}
        edge={look?.edge ?? sportTheme[sport].edge}
        radius={22}
        style={styles.fill}
        faceStyle={wide ? styles.wideFace : styles.halfFace}
      >
        <Emblem sport={sport} category={category.id} size={wide ? 92 : 68} />
        <Text style={wide ? styles.wideName : styles.name}>{category.name}</Text>
      </SinkButton>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' },
  wide: { width: '100%' },
  half: { width: '47.5%' },
  fill: { flexGrow: 1 },
  wideFace: { minHeight: 116, flexDirection: 'row', alignItems: 'center', gap: 20, paddingHorizontal: 22, paddingVertical: 12 },
  halfFace: { minHeight: 130, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 12 },
  wideName: { flex: 1, fontFamily: font.display, fontSize: 36, color: color.ink },
  name: { fontFamily: font.display, fontSize: 20, lineHeight: 23, color: color.ink, textAlign: 'center' },
});
