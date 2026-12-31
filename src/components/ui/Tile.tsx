import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { color, font } from '../../theme';
import { useReduceMotion } from '../useReduceMotion';
import { SinkButton } from './SinkButton';

type Props = {
  name: string; art: ReactNode; face: string; edge: string;
  /** Position in the grid, used to deal the tiles out one after another. */
  order: number;
  wide?: boolean;
  onPress: () => void;
};

export function Tile({ name, art, face, edge, order, wide, onPress }: Props) {
  const still = useReduceMotion();
  const pop = useRef(new Animated.Value(still ? 1 : 0)).current;
  useEffect(() => {
    if (still) { pop.setValue(1); return; }
    const run = Animated.spring(pop, { toValue: 1, delay: Math.min(order, 8) * 45, friction: 6, tension: 90, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [still, order, pop]);

  const tilt = pop.interpolate({ inputRange: [0, 1], outputRange: [order % 2 ? '10deg' : '-10deg', '0deg'] });
  return (
    <Animated.View style={[wide ? styles.wide : styles.half, { transform: [{ scale: pop }, { rotate: tilt }] }]}>
      <SinkButton
        label={name} onPress={onPress} face={face} edge={edge} radius={22}
        style={styles.fill} faceStyle={wide ? styles.wideFace : styles.halfFace}
      >
        {art}
        <Text style={wide ? styles.wideName : styles.name}>{name}</Text>
      </SinkButton>
    </Animated.View>
  );
}

/** Lays tiles out in pairs. Wide tiles take a full row. */
export function TileGrid({ children }: { children: ReactNode }) {
  return <View style={styles.grid}>{children}</View>;
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' },
  wide: { width: '100%' },
  half: { width: '47.5%' },
  fill: { flexGrow: 1 },
  wideFace: { minHeight: 104, flexDirection: 'row', alignItems: 'center', gap: 20, paddingHorizontal: 22, paddingVertical: 8 },
  halfFace: { minHeight: 130, alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 8, paddingVertical: 12 },
  wideName: { flex: 1, fontFamily: font.display, fontSize: 34, color: color.ink },
  name: { fontFamily: font.display, fontSize: 20, lineHeight: 23, color: color.ink, textAlign: 'center' },
});
