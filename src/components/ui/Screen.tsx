import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import type { SportId } from '../../data/catalog';
import { color, font } from '../../theme';
import { Ground } from '../scenes/Ground';
import { Star } from './Star';

type Props = { sport: SportId; title: string; onBack?: () => void; stars?: number; children: ReactNode };

export function Screen({ sport, title, onBack, stars, children }: Props) {
  const inset = useSafeAreaInsets();
  return (
    <View style={styles.root}>
      <Ground sport={sport} />
      <View style={[styles.bar, { paddingTop: inset.top + 8 }]}>
        {onBack && (
          <Pressable accessibilityRole="button" accessibilityLabel="Go back" onPress={onBack} style={styles.back}>
            <Svg width={26} height={26} viewBox="0 0 24 24">
              <Path d="M15 5l-7 7 7 7" stroke={color.chalk} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        )}
        <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit accessibilityRole="header">{title}</Text>
        {stars !== undefined && <StarTotal stars={stars} />}
      </View>
      <ScrollView
        contentContainerStyle={[styles.body, { paddingBottom: inset.bottom + 20 }]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </View>
  );
}

export function StarTotal({ stars }: { stars: number }) {
  return (
    <View style={styles.total} accessible accessibilityLabel={`${stars} stars`}>
      <Star size={20} />
      <Text style={styles.totalText}>{stars}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingBottom: 10 },
  back: { width: 48, height: 48, marginLeft: -10, alignItems: 'center', justifyContent: 'center' },
  title: { flex: 1, minHeight: 48, lineHeight: 48, fontFamily: font.display, fontSize: 28, color: color.chalk },
  total: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  totalText: { fontFamily: font.display, fontSize: 22, color: color.chalk },
  body: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 6, width: '100%', maxWidth: 560, alignSelf: 'center' },
});
