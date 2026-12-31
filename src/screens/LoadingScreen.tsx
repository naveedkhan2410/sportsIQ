import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../components/ui/Screen';
import type { SportId } from '../data/catalog';
import { color, font } from '../theme';

type Props = { sport: SportId; title: string; onBack: () => void };

export function LoadingScreen({ sport, title, onBack }: Props) {
  // Fast loads should not flash a spinner.
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 300);
    return () => clearTimeout(timer);
  }, []);
  return (
    <Screen sport={sport} title={title} onBack={onBack}>
      {slow && (
        <View style={styles.wrap}>
          <ActivityIndicator size="large" color={color.sun} />
          <Text style={styles.text}>Getting your questions</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, paddingBottom: 60 },
  text: { fontFamily: font.bold, fontSize: 20, color: color.chalk },
});
