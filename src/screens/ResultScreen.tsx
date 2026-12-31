import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { Scoreline } from '../components/ui/Scoreline';
import { Screen } from '../components/ui/Screen';
import { Star } from '../components/ui/Star';
import type { Category, Sport } from '../data/catalog';
import { countCorrect, isCorrect, type Answer, type Question } from '../game/quiz';
import { color, font, sportTheme } from '../theme';

type Props = {
  sport: Sport; category: Category; questions: Question[]; answers: Answer[]; earned: number; total: number;
  onAgain: () => void; onDifficulty: () => void; onCategory: () => void; onSport: () => void;
};

export function ResultScreen(p: Props) {
  const right = countCorrect(p.questions, p.answers);
  const timedOut = p.answers.includes(null);
  const pop = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 4, tension: 90, useNativeDriver: true }).start();
  }, [pop]);
  const quiet = { face: color.chalk, edge: sportTheme[p.sport.id].edge, size: 18 };

  return (
    <Screen sport={p.sport.id} title={timedOut ? "Time's up" : p.sport.id === 'football' ? 'Full time' : 'Innings over'} stars={p.total}>
      <Animated.View style={[styles.haul, { transform: [{ scale: pop }] }]}>
        <Text style={styles.earned}>+{p.earned}</Text>
        <Star size={64} />
      </Animated.View>
      <View style={styles.score}>
        <Scoreline marks={p.questions.map((q, i) => (isCorrect(q, p.answers[i]) ? 'right' : 'wrong'))} size={24} />
        <Text style={styles.count}>{right} of {p.questions.length} correct</Text>
      </View>
      <GameButton label="Play again" onPress={p.onAgain} />
      <View style={styles.row}>
        <GameButton label="Difficulty" onPress={p.onDifficulty} style={styles.third} {...quiet} />
        <GameButton label="Category" onPress={p.onCategory} style={styles.third} {...quiet} />
      </View>
      <GameButton label="Change sport" onPress={p.onSport} {...quiet} />
      <View style={styles.review}>
        {p.questions.map((q, i) => {
          const ok = isCorrect(q, p.answers[i]);
          const given = p.answers[i];
          return (
            <View key={q.text} style={styles.item}>
              <Text style={styles.q}>{q.text}</Text>
              <Text style={[styles.a, { color: color.right }]}>{q.options[q.correctIndex]}</Text>
              {!ok && (
                <Text style={[styles.a, { color: color.wrong }]}>
                  {given === null ? 'Not answered' : `You said ${q.options[given]}`}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  haul: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 8 },
  earned: { fontFamily: font.display, fontSize: 84, lineHeight: 96, color: color.chalk },
  score: { alignItems: 'center', gap: 10, marginBottom: 24 },
  count: { fontFamily: font.bold, fontSize: 18, color: color.chalk },
  row: { flexDirection: 'row', gap: 12, marginVertical: 12 },
  third: { flex: 1 },
  review: { marginTop: 26, padding: 18, gap: 16, borderRadius: 16, backgroundColor: color.ink },
  item: { gap: 3 },
  q: { fontFamily: font.body, fontSize: 16, lineHeight: 22, color: color.chalk },
  a: { fontFamily: font.bold, fontSize: 16, lineHeight: 22 },
});
