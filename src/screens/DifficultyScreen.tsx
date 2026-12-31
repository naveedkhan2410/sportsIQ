import { StyleSheet, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { Screen } from '../components/ui/Screen';
import { Star } from '../components/ui/Star';
import { DIFFICULTIES, type Category, type Difficulty, type Sport } from '../data/catalog';
import { color, sportTheme } from '../theme';

type Props = {
  sport: Sport; category: Category; stars: number; onBack: () => void; onPick: (d: Difficulty) => void;
};

export function DifficultyScreen({ sport, category, stars, onBack, onPick }: Props) {
  const t = sportTheme[sport.id];
  return (
    <Screen sport={sport.id} title={category.name} onBack={onBack} stars={stars}>
      <View style={styles.stack}>
        {DIFFICULTIES.map((d) => (
          <GameButton
            key={d.id}
            label={d.name}
            size={30}
            align="left"
            onPress={() => onPick(d.id)}
            face={color.chalk}
            edge={t.edge}
            accessibilityLabel={`${d.name}, ${d.stars} ${d.stars === 1 ? 'star' : 'stars'} per correct answer`}
            right={
              <View style={styles.stars}>
                {Array.from({ length: d.stars }, (_, i) => <Star key={i} size={28} fill="#E5A313" />)}
              </View>
            }
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  stack: { flex: 1, justifyContent: 'center', gap: 20, paddingBottom: 40 },
  stars: { flexDirection: 'row', gap: 2 },
});
