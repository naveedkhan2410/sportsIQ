import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, StyleSheet, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import type { SportId } from '../../data/catalog';
import { color } from '../../theme';

export type Play = 'ready' | 'right' | 'wrong';
type Props = { sport: SportId; play: Play };

const W = 320;
const H = 150;
export const PLAY_MS = 750;

/** One question is one play: a penalty in football, a delivery in cricket. */
export function PlayScene({ sport, play }: Props) {
  const t = useRef(new Animated.Value(0)).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => live && setReduceMotion(v));
    return () => { live = false; };
  }, []);

  useEffect(() => {
    t.setValue(0);
    if (play === 'ready') return;
    if (reduceMotion) { t.setValue(1); return; }
    const run = Animated.timing(t, { toValue: 1, duration: PLAY_MS, easing: Easing.linear, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [play, reduceMotion, t]);

  return (
    <View style={styles.scene} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {sport === 'football' ? <Penalty t={t} play={play} /> : <Delivery t={t} play={play} />}
    </View>
  );
}

type SceneProps = { t: Animated.Value; play: Play };
const at = (t: Animated.Value, inputRange: number[], outputRange: number[] | string[]) =>
  t.interpolate({ inputRange, outputRange: outputRange as number[] });

function Penalty({ t, play }: SceneProps) {
  const right = play === 'right';
  // Right: ball to the top-right corner, keeper goes left. Wrong: keeper reaches the ball.
  const ballX = right ? at(t, [0, 0.55, 1], [0, 92, 92]) : at(t, [0, 0.5, 1], [0, -52, -30]);
  const ballY = right ? at(t, [0, 0.55, 0.8, 1], [0, -98, -60, -34]) : at(t, [0, 0.5, 1], [0, -66, -10]);
  const ballScale = at(t, [0, 0.55, 1], [1, 0.62, 0.62]);
  const keeperX = at(t, [0, 0.12, 0.5, 1], [0, 0, -46, -50]);
  const keeperTurn = at(t, [0, 0.12, 0.5, 1], ['0deg', '0deg', '-62deg', '-70deg']);
  return (
    <>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <G stroke={color.chalk} strokeWidth={1} opacity={0.32}>
          {Array.from({ length: 14 }, (_, i) => <Line key={`v${i}`} x1={56 + i * 16} y1={12} x2={56 + i * 16} y2={110} />)}
          {Array.from({ length: 6 }, (_, i) => <Line key={`h${i}`} x1={48} y1={26 + i * 16} x2={272} y2={26 + i * 16} />)}
        </G>
        <Path d="M48 112V12H272V112" stroke={color.chalk} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <Line x1={8} y1={112} x2={312} y2={112} stroke={color.chalk} strokeWidth={3} opacity={0.7} />
      </Svg>
      <Animated.View style={[styles.keeper, { transform: [{ translateX: keeperX }, { rotate: keeperTurn }] }]}>
        <Svg width={56} height={76} viewBox="0 0 56 76">
          <Path d="M20 34L8 12M36 34L48 12" stroke={color.sun} strokeWidth={8} strokeLinecap="round" />
          <Circle cx={7} cy={9} r={6} fill={color.chalk} />
          <Circle cx={49} cy={9} r={6} fill={color.chalk} />
          <Circle cx={28} cy={16} r={9} fill="#8D5B3E" />
          <Rect x={17} y={27} width={22} height={26} rx={7} fill={color.sun} />
          <Path d="M23 52V71M33 52V71" stroke={color.ink} strokeWidth={8} strokeLinecap="round" />
        </Svg>
      </Animated.View>
      <Animated.View style={[styles.football, { transform: [{ translateX: ballX }, { translateY: ballY }, { scale: ballScale }] }]}>
        <Svg width={30} height={30} viewBox="0 0 30 30">
          <Circle cx={15} cy={15} r={14} fill={color.chalk} />
          <Path d="M15 9l5.7 4.1-2.2 6.7h-7L9.300 13.100z" fill={color.ink} />
          <Path d="M15 9V2M20.700 13.100l6.300-2.400M18.500 19.800l4 5.500M11.500 19.800l-4 5.500M9.300 13.100L3 10.700" stroke={color.ink} strokeWidth={1.800} />
        </Svg>
      </Animated.View>
    </>
  );
}

function Delivery({ t, play }: SceneProps) {
  const right = play === 'right';
  // Side on: the ball comes from the right, pitches, then is hit for six or beats the bat.
  const ballX = right ? at(t, [0, 0.25, 0.4, 1], [0, -110, -172, 60]) : at(t, [0, 0.25, 0.5, 1], [0, -110, -226, -240]);
  const ballY = right ? at(t, [0, 0.25, 0.4, 0.7, 1], [0, 52, 28, -60, -110]) : at(t, [0, 0.25, 0.5, 1], [0, 52, 34, 54]);
  const batTurn = right
    ? at(t, [0, 0.25, 0.42, 0.6, 1], ['28deg', '50deg', '-30deg', '-105deg', '-105deg'])
    : at(t, [0, 0.36, 0.55, 1], ['28deg', '28deg', '-60deg', '-60deg']);
  const hit = (deg: number) => at(t, [0, 0.5, 0.75, 1], ['0deg', '0deg', `${deg}deg`, `${deg}deg`]);
  const bailY = at(t, [0, 0.5, 0.75, 1], [0, 0, -34, -8]);
  const bailX = at(t, [0, 0.5, 1], [0, 0, -34]);
  const falls = play === 'wrong';
  return (
    <>
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Path d="M6 124H314L304 142H16Z" fill="#D9BE8A" />
        <Line x1={92} y1={125} x2={88} y2={141} stroke={color.chalk} strokeWidth={3} />
      </Svg>
      {[0, 1, 2].map((i) => (
        <Animated.View
          key={i}
          style={[styles.stump, { left: 40 + i * 9, transform: falls ? [{ rotate: hit([-58, -34, -14][i]) }] : [] }]}
        />
      ))}
      <Animated.View style={[styles.bail, falls && { transform: [{ translateX: bailX }, { translateY: bailY }] }]} />
      <Svg width={W} height={H} style={StyleSheet.absoluteFill}>
        <Circle cx={98} cy={38} r={11} fill="#8D5B3E" />
        <Path d="M86 36a12 12 0 0 1 24 0h7v4H86z" fill={color.sun} />
        <Path d="M96 56L92 88" stroke={color.chalk} strokeWidth={19} strokeLinecap="round" />
        <Path d="M90 92L82 126M95 92L108 126" stroke={color.chalkDim} strokeWidth={11} strokeLinecap="round" />
        <Path d="M99 60L115 76" stroke={color.chalk} strokeWidth={8} strokeLinecap="round" />
      </Svg>
      <Animated.View style={[styles.batPivot, { transform: [{ rotate: play === 'ready' ? '28deg' : batTurn }] }]}>
        <View style={styles.batHandle} />
        <View style={styles.batBlade} />
      </Animated.View>
      <Animated.View style={[styles.cricketBall, { transform: [{ translateX: ballX }, { translateY: ballY }] }]}>
        <View style={styles.seam} />
      </Animated.View>
    </>
  );
}

const BAT = 64;
const styles = StyleSheet.create({
  scene: { width: W, height: H, alignSelf: 'center' },
  keeper: { position: 'absolute', left: W / 2 - 28, top: 38, width: 56, height: 76 },
  football: { position: 'absolute', left: W / 2 - 15, top: 118, width: 30, height: 30 },
  stump: {
    position: 'absolute', top: 72, width: 5, height: 56, borderRadius: 2.5,
    backgroundColor: '#F0D79C', transformOrigin: '50% 100%',
  },
  bail: { position: 'absolute', left: 39, top: 68, width: 25, height: 4, borderRadius: 2, backgroundColor: color.chalk },
  batPivot: {
    position: 'absolute', left: 109, top: 70, width: 14, height: BAT, alignItems: 'center', transformOrigin: '50% 0%',
  },
  batHandle: { width: 5, height: 18, backgroundColor: color.ink, borderTopLeftRadius: 3, borderTopRightRadius: 3 },
  batBlade: { width: 13, height: BAT - 18, borderRadius: 4, backgroundColor: '#E9C27C' },
  cricketBall: {
    position: 'absolute', left: 278, top: 58, width: 17, height: 17, borderRadius: 9,
    backgroundColor: '#D8434B', alignItems: 'center', justifyContent: 'center',
  },
  seam: { width: 3, height: 15, borderRadius: 2, backgroundColor: color.chalk, transform: [{ rotate: '24deg' }] },
});
