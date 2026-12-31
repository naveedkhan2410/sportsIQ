import { useRef, type ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

const DEPTH = 6;

type Props = {
  label: string;
  onPress: () => void;
  face: string;
  edge: string;
  radius?: number;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  faceStyle?: StyleProp<ViewStyle>;
  children: ReactNode;
};

/** The base of every button: a face that physically sinks onto its edge when pressed. */
export function SinkButton({ label, onPress, face, edge, radius = 16, disabled, style, faceStyle, children }: Props) {
  const y = useRef(new Animated.Value(0)).current;
  const move = (toValue: number) =>
    Animated.timing(y, { toValue, duration: 70, useNativeDriver: true }).start();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => move(DEPTH - 1)}
      onPressOut={() => move(0)}
      style={style}
    >
      <View style={[styles.edge, { backgroundColor: edge, borderRadius: radius }]}>
        <Animated.View
          style={[styles.face, { backgroundColor: face, borderRadius: radius, transform: [{ translateY: y }] }, faceStyle]}
        >
          {children}
        </Animated.View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  edge: { flexGrow: 1, paddingBottom: DEPTH },
  face: { flexGrow: 1 },
});
