import { useRef, type ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { color, font } from '../../theme';

const DEPTH = 6;

type Props = {
  label: string;
  onPress: () => void;
  face?: string;
  edge?: string;
  textColor?: string;
  align?: 'center' | 'left';
  size?: number;
  disabled?: boolean;
  right?: ReactNode;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

/** A chunky button whose face physically sinks onto its edge when pressed. */
export function GameButton({
  label, onPress, face = color.sun, edge = color.sunEdge, textColor = color.ink,
  align = 'center', size = 22, disabled, right, style, accessibilityLabel,
}: Props) {
  const y = useRef(new Animated.Value(0)).current;
  const move = (toValue: number) =>
    Animated.timing(y, { toValue, duration: 70, useNativeDriver: true }).start();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => move(DEPTH - 1)}
      onPressOut={() => move(0)}
      style={style}
    >
      <View style={[styles.edge, { backgroundColor: edge }]}>
        <Animated.View style={[styles.face, { backgroundColor: face, transform: [{ translateY: y }] }]}>
          <Text style={[styles.label, { color: textColor, fontSize: size, textAlign: align }]}>{label}</Text>
          {right}
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  edge: { borderRadius: 16, paddingBottom: DEPTH },
  face: {
    borderRadius: 16, minHeight: 54, paddingHorizontal: 18, paddingVertical: 10,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  label: { flex: 1, fontFamily: font.display },
});
