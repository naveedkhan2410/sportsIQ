import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, Line, Rect } from 'react-native-svg';
import type { SportId } from '../../data/catalog';
import { sportTheme } from '../../theme';

/** Mown-grass stripes with the markings of the chosen sport. Fills its parent. */
export function Ground({ sport }: { sport: SportId }) {
  const t = sportTheme[sport];
  const line = { stroke: t.line, strokeWidth: 2.5, fill: 'none', opacity: 0.35 };
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: t.ground, overflow: 'hidden', pointerEvents: 'none' }]}>
      <Svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        {[0, 2, 4, 6, 8].map((i) => (
          <Rect key={i} x={0} y={i * 89} width={400} height={89} fill={t.stripe} />
        ))}
        {sport === 'football' ? (
          <>
            <Line x1={0} y1={400} x2={400} y2={400} {...line} />
            <Circle cx={200} cy={400} r={92} {...line} />
            <Circle cx={200} cy={400} r={5} fill={t.line} opacity={0.35} />
          </>
        ) : (
          <>
            <Ellipse cx={200} cy={400} rx={165} ry={235} {...line} strokeDasharray="10 12" />
            <Rect x={174} y={300} width={52} height={200} {...line} />
            <Line x1={160} y1={322} x2={240} y2={322} {...line} />
            <Line x1={160} y1={478} x2={240} y2={478} {...line} />
          </>
        )}
      </Svg>
    </View>
  );
}
