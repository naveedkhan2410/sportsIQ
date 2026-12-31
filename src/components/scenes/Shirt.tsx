import Svg, { Path, Text } from 'react-native-svg';
import type { Shirt } from '../../data/teams';
import { color, font } from '../../theme';

const line = { stroke: color.ink, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

type ArtProps = { main: string; trim: string; stripes?: boolean };

/** A shirt drawn in a 64 by 64 space, for use inside an Svg. */
export function ShirtArt({ main, trim, stripes }: ArtProps) {
  return (
    <>
      <Path d="M21 6L4 17L11 32L18 28V58H46V28L53 32L60 17L43 6Q32 17 21 6Z" fill={main} {...line} />
      {stripes && <Path d="M22 12V57M32 14V57M42 12V57" stroke="#FFFFFF" strokeWidth={5} />}
      <Path d="M4 17L11 32L18 28V16ZM60 17L53 32L46 28V16Z" fill={trim} {...line} />
      <Path d="M18 58H46" {...line} />
      <Path d="M21 6Q32 17 43 6" stroke={trim} strokeWidth={4} fill="none" />
    </>
  );
}

export function TeamShirt({ shirt, size }: { shirt: Shirt; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 2 64 60">
      <ShirtArt main={shirt.main} trim={shirt.trim} stripes={shirt.stripes} />
      {shirt.stripes && <Path d="M20 32H44V46H20Z" fill="#FFFFFF" />}
      <Text
        x={32} y={43} fontFamily={font.display} fontSize={shirt.code.length > 3 ? 9 : 11.5}
        fill={shirt.text} textAnchor="middle"
      >
        {shirt.code}
      </Text>
    </Svg>
  );
}
