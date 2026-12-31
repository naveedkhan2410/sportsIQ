import { Pressable, StyleSheet, Text, View } from 'react-native';
import { color, font } from '../../theme';

type Tab<Id extends string> = { id: Id; name: string };
type Props<Id extends string> = { tabs: Tab<Id>[]; selected: Id; onSelect: (id: Id) => void; track: string };

export function Tabs<Id extends string>({ tabs, selected, onSelect, track }: Props<Id>) {
  return (
    <View style={[styles.track, { backgroundColor: track }]} accessibilityRole="tablist">
      {tabs.map((t) => {
        const on = t.id === selected;
        return (
          <Pressable
            key={t.id}
            accessibilityRole="tab"
            accessibilityLabel={t.name}
            accessibilityState={{ selected: on }}
            onPress={() => onSelect(t.id)}
            style={[styles.tab, on && styles.on]}
          >
            <Text style={[styles.name, on && { color: color.ink }]}>{t.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', borderRadius: 18, padding: 5, marginVertical: 16 },
  tab: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: 14 },
  on: { backgroundColor: color.chalk },
  name: { fontFamily: font.display, fontSize: 20, color: color.chalk },
});
