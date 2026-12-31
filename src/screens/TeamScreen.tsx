import { View } from 'react-native';
import { CATEGORY_LOOK, Emblem } from '../components/scenes/Emblem';
import { TeamShirt } from '../components/scenes/Shirt';
import { Screen } from '../components/ui/Screen';
import { Tile, TileGrid } from '../components/ui/Tile';
import type { Category, Sport } from '../data/catalog';
import type { Team } from '../data/teams';
import { color, sportTheme } from '../theme';

type Props = {
  sport: Sport; category: Category; stars: number;
  onBack: () => void; onAll: () => void; onTeam: (t: Team) => void;
};

export function TeamScreen({ sport, category, stars, onBack, onAll, onTeam }: Props) {
  const look = CATEGORY_LOOK[sport.id][category.id];
  const edge = sportTheme[sport.id].edge;
  return (
    <Screen sport={sport.id} title={category.name} onBack={onBack} stars={stars}>
      {category.all && (
        <View style={{ marginBottom: 14 }}>
          <Tile
            name={category.all} order={0} wide onPress={onAll} face={look?.face ?? color.chalk} edge={look?.edge ?? edge}
            art={<Emblem sport={sport.id} category={category.id} size={84} />}
          />
        </View>
      )}
      <TileGrid>
        {category.teams?.map((t, i) => (
          <Tile
            key={t.id} name={t.name} order={i + 1} onPress={() => onTeam(t)} face={color.chalk} edge={edge}
            art={<TeamShirt shirt={t.shirt} size={72} />}
          />
        ))}
      </TileGrid>
    </Screen>
  );
}
