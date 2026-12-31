import { useState } from 'react';
import { KeyboardAvoidingView, StyleSheet, Text, TextInput, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { Screen } from '../components/ui/Screen';
import type { SportId } from '../data/catalog';
import { color, font } from '../theme';

type Props = { sport: SportId; onBack: () => void; onDone: (name: string) => void };

export function NameScreen({ sport, onBack, onDone }: Props) {
  const [name, setName] = useState('');
  const clean = name.trim();
  const submit = () => clean && onDone(clean);
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <Screen sport={sport} title="Before you play" onBack={onBack}>
        <View style={styles.wrap}>
          <Text style={styles.ask}>What name goes on your shirt?</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            onSubmitEditing={submit}
            placeholder="Your name"
            placeholderTextColor="#6B7F7A"
            accessibilityLabel="Your name"
            maxLength={16}
            autoCorrect={false}
            returnKeyType="done"
            style={styles.input}
          />
          <GameButton label="Start quiz" onPress={submit} disabled={!clean} style={!clean && { opacity: 0.55 }} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, justifyContent: 'center', gap: 18, paddingBottom: 60 },
  ask: { fontFamily: font.display, fontSize: 38, lineHeight: 42, color: color.chalk },
  input: {
    backgroundColor: color.chalk, color: color.ink, borderRadius: 16, minHeight: 60,
    paddingHorizontal: 18, fontFamily: font.bold, fontSize: 22,
  },
});
