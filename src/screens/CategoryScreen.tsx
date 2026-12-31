import { StyleSheet, View } from 'react-native';
import { GameButton } from '../components/ui/GameButton';
import { Screen } from '../components/ui/Screen';
import type { Category, Sport } from '../data/catalog';
import { color, sportTheme } from '../theme';

type Props = { sport: Sport; stars: number; onBack: () => void; onPick: (c: Category) => void };

export function CategoryScreen({ sport, stars, onBack, onPick }: Props) {
  const t = sportTheme[sport.id];
  return (
    <Screen sport={sport.id} title={sport.name} onBack={onBack} stars={stars}>
      <View style={styles.grid}>
        {sport.categories.map((c) => (
          <GameButton
            key={c.id}
            label={c.name}
            onPress={() => onPick(c)}
            face={color.chalk}
            edge={t.edge}
            style={c.name.length > 16 ? styles.full : styles.cell}
          />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' },
  cell: { width: '47.5%' },
  full: { width: '100%' },
});
