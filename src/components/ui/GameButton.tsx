import type { ReactNode } from 'react';
import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { color, font } from '../../theme';
import { SinkButton } from './SinkButton';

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

export function GameButton({
  label, onPress, face = color.sun, edge = color.sunEdge, textColor = color.ink,
  align = 'center', size = 22, disabled, right, style, accessibilityLabel,
}: Props) {
  return (
    <SinkButton
      label={accessibilityLabel ?? label} onPress={onPress} face={face} edge={edge}
      disabled={disabled} style={style} faceStyle={styles.face}
    >
      <Text style={[styles.label, { color: textColor, fontSize: size, textAlign: align }]}>{label}</Text>
      {right}
    </SinkButton>
  );
}

const styles = StyleSheet.create({
  face: {
    minHeight: 54, paddingHorizontal: 18, paddingVertical: 10,
    flexDirection: 'row', alignItems: 'center', gap: 12,
  },
  label: { flex: 1, fontFamily: font.display },
});
