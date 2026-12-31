import { CATEGORY_LOOK, Emblem } from '../components/scenes/Emblem';
import { Screen } from '../components/ui/Screen';
import { Tabs } from '../components/ui/Tabs';
import { Tile, TileGrid } from '../components/ui/Tile';
import type { Category, Group, Sport } from '../data/catalog';
import { color, sportTheme } from '../theme';

type Props = {
  sport: Sport; stars: number; group: Group['id'];
  onGroup: (id: Group['id']) => void; onBack: () => void; onPick: (c: Category) => void;
};

export function CategoryScreen({ sport, stars, group, onGroup, onBack, onPick }: Props) {
  const shown = sport.groups.find((g) => g.id === group) ?? sport.groups[0];
  const tile = (c: Category, order: number, wide = false) => {
    const look = CATEGORY_LOOK[sport.id][c.id];
    return (
      <Tile
        key={c.id} name={c.name} order={order} wide={wide} onPress={() => onPick(c)}
        face={look?.face ?? color.chalk} edge={look?.edge ?? sportTheme[sport.id].edge}
        art={<Emblem sport={sport.id} category={c.id} size={wide ? 84 : 68} />}
      />
    );
  };
  return (
    <Screen sport={sport.id} title={sport.name} onBack={onBack} stars={stars}>
      {tile(sport.generic, 0, true)}
      <Tabs tabs={sport.groups} selected={shown.id} onSelect={onGroup} track={sportTheme[sport.id].edge} />
      <TileGrid>{shown.categories.map((c, i) => tile(c, i + 1))}</TileGrid>
    </Screen>
  );
}
