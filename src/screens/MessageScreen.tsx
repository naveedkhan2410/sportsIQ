import { StyleSheet, Text, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { Screen } from '../components/ui/Screen';
import type { SportId } from '../data/catalog';
import { color, font, sportTheme } from '../theme';

type Action = { label: string; onPress: () => void };
type Props = { sport: SportId; title: string; message: string; onBack?: () => void; actions: Action[] };

/** Says what went wrong and offers the next step. The first action is the main one. */
export function MessageScreen({ sport, title, message, onBack, actions }: Props) {
  return (
    <Screen sport={sport} title={title} onBack={onBack}>
      <View style={styles.wrap}>
        <Text style={styles.message} accessibilityRole="alert">{message}</Text>
        {actions.map((a, i) => (
          <GameButton
            key={a.label}
            label={a.label}
            onPress={a.onPress}
            {...(i > 0 && { face: color.chalk, edge: sportTheme[sport].edge })}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', gap: 16, paddingBottom: 60 },
  message: { fontFamily: font.bold, fontSize: 24, lineHeight: 32, color: color.chalk, marginBottom: 8 },
});
