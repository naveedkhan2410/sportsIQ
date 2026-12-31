import type { ReactNode } from 'react';
import Svg, { Circle, Ellipse, G, Line, Path, Rect, Text } from 'react-native-svg';
import { ShirtArt } from './Shirt';
import type { SportId } from '../../data/catalog';
import { color, font } from '../../theme';

type Look = { face: string; edge: string; art: ReactNode };

const INK = color.ink;
const CHALK = color.chalk;
const RED = '#D8434B';
const GOLD = '#F2A922';
const WOOD = '#E9B66B';
const line = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;

const number = (value: string, x: number, y: number) => (
  <Text x={x} y={y} fontFamily={font.display} fontSize={25} fill={INK} textAnchor="middle">{value}</Text>
);
const star = (x: number, y: number, s: number, fill = CHALK) => (
  <Path
    d="M0-10L2.9-3.4 10-2.8 4.6 1.9 6.3 9 0 5.2-6.3 9-4.6 1.9-10-2.8-2.9-3.4Z"
    transform={`translate(${x} ${y}) scale(${s})`} fill={fill} {...line}
  />
);

// Original artwork: each picture hints at the competition without using its official logo.
export const CATEGORY_LOOK: Record<SportId, Record<string, Look>> = {
  cricket: {
    generic: { // Bat and ball
      face: '#FFD36B', edge: '#B98420',
      art: (
        <>
          <G transform="rotate(38 32 32)">
            <Rect x={29} y={2} width={6} height={20} rx={3} fill={INK} {...line} />
            <Path d="M24 21H40V54Q40 60 32 60T24 54Z" fill={WOOD} {...line} />
            <Line x1={32} y1={28} x2={32} y2={50} {...line} strokeWidth={2} opacity={0.4} />
          </G>
          <Circle cx={47} cy={46} r={11} fill={RED} {...line} />
          <Path d="M41 39Q49 46 47 56" stroke={CHALK} strokeWidth={2.5} fill="none" />
        </>
      ),
    },
    odi: { // A day in the sun, 50 overs
      face: '#93D3F2', edge: '#3D7FA3',
      art: (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <Path key={a} d="M26 12L32 2L38 12Z" transform={`rotate(${a} 32 32)`} fill={GOLD} {...line} />
          ))}
          <Circle cx={32} cy={32} r={20} fill="#FFD95E" {...line} />
          {number('50', 32, 41)}
        </>
      ),
    },
    t20i: { // Fast and furious, 20 overs
      face: '#F7A79C', edge: '#A9503F',
      art: (
        <>
          <Path d="M38 2L10 36H27L20 62L54 25H36L46 2Z" fill="#FFD95E" {...line} />
          <Circle cx={46} cy={46} r={15} fill={CHALK} {...line} />
          <Text x={46} y={53} fontFamily={font.display} fontSize={18} fill={INK} textAnchor="middle">20</Text>
        </>
      ),
    },
    test: { // The red ball
      face: '#F3EBD6', edge: '#A3987A',
      art: (
        <>
          <Circle cx={32} cy={32} r={27} fill={RED} {...line} />
          <Path d="M24 7Q38 32 24 57M31 6Q45 32 31 58" stroke={CHALK} strokeWidth={2.5} fill="none" />
          {[16, 24, 32, 40, 48].map((y) => (
            <Line key={y} x1={28} y1={y} x2={39} y2={y} stroke={CHALK} strokeWidth={2.5} strokeLinecap="round" />
          ))}
          <Path d="M12 24Q14 17 19 13" stroke={CHALK} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.6} />
        </>
      ),
    },
    ipl: { // The orange cap
      face: '#BDB2F5', edge: '#6A5CB0',
      art: (
        <>
          <Path d="M8 40Q8 14 32 14T54 40Z" fill="#FF9340" {...line} />
          <Path d="M32 14Q24 24 24 40M32 14Q42 24 42 40" {...line} strokeWidth={2} fill="none" opacity={0.45} />
          <Path d="M6 40H50Q62 41 61 49Q46 45 6 47Z" fill="#E06F1B" {...line} />
          <Circle cx={32} cy={13} r={3.5} fill="#E06F1B" {...line} />
        </>
      ),
    },
    bbl: { // Light-up stumps
      face: '#8FE0B8', edge: '#3C8D66',
      art: (
        <>
          {[16, 29, 42].map((x) => <Rect key={x} x={x} y={22} width={7} height={38} rx={3} fill={CHALK} {...line} />)}
          <Rect x={13} y={13} width={17} height={7} rx={3.5} fill="#FF5A5A" transform="rotate(-20 21 16)" {...line} />
          <Rect x={35} y={12} width={17} height={7} rx={3.5} fill="#FF5A5A" transform="rotate(16 43 15)" {...line} />
          <Path d="M32 2V8M10 6L14 10M54 5L51 9" {...line} />
        </>
      ),
    },
    psl: { // Crescent and star
      face: '#A8DE8C', edge: '#568A3B',
      art: (
        <>
          <Path d="M40 8A25 25 0 1 0 56 45A21 21 0 0 1 40 8Z" fill={CHALK} {...line} />
          {star(47, 24, 1.05, GOLD)}
        </>
      ),
    },
    teams: { // Two sides facing each other
      face: '#F5B3CF', edge: '#A55A7C',
      art: (
        <>
          <G transform="translate(-3 -2) scale(0.72)"><ShirtArt main="#1D6FD1" trim="#FF9A3D" /></G>
          <G transform="translate(21 19) scale(0.72)"><ShirtArt main="#FFCD1F" trim="#0B6B45" /></G>
        </>
      ),
    },
  },
  football: {
    generic: { // The ball
      face: '#FFD36B', edge: '#B98420',
      art: (
        <>
          <Circle cx={32} cy={32} r={27} fill={CHALK} {...line} />
          <Path d="M32 21L42.5 28.6 38.5 41H25.5L21.5 28.6Z" fill={INK} {...line} />
          <Path d="M32 21V6M42.5 28.6L57 24M38.5 41L47 53M25.5 41L17 53M21.5 28.6L7 24" {...line} />
        </>
      ),
    },
    worldcup: { // The world
      face: '#93D3F2', edge: '#3D7FA3',
      art: (
        <>
          <Circle cx={32} cy={32} r={27} fill="#4FA3E0" {...line} />
          <Path d="M14 17Q24 9 31 15Q34 22 26 26Q26 34 19 35Q9 30 9 26ZM38 31Q50 25 56 33Q55 45 45 52Q38 48 40 41Q34 37 38 31Z" fill="#7BD389" {...line} strokeWidth={2.5} />
          <Ellipse cx={32} cy={32} rx={12} ry={27} {...line} strokeWidth={1.8} fill="none" opacity={0.4} />
          <Line x1={5} y1={32} x2={59} y2={32} {...line} strokeWidth={1.8} opacity={0.4} />
        </>
      ),
    },
    euros: { // A gold cup
      face: '#F5B3CF', edge: '#A55A7C',
      art: <Trophy />,
    },
    copa: { // The sun of the south
      face: '#A8DE8C', edge: '#568A3B',
      art: (
        <>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
            <Path key={a} d="M27 14L32 1L37 14Z" transform={`rotate(${a} 32 32)`} fill={GOLD} {...line} strokeWidth={2.5} />
          ))}
          <Circle cx={32} cy={32} r={18} fill={CHALK} {...line} />
          <Path d="M32 24L39 29.2L36.4 37.5H27.6L25 29.2Z" fill={INK} {...line} strokeWidth={2} />
          <Path d="M32 24V15M39 29.2L48 26M36.4 37.5L42 45M27.6 37.5L22 45M25 29.2L16 26" {...line} strokeWidth={2.5} />
        </>
      ),
    },
    laliga: { // A Spanish fan
      face: '#F7A79C', edge: '#A9503F',
      art: (
        <G transform="translate(6.4 4) scale(0.8)">
          {[-75, -45, -15, 15, 45, 75].map((a, i) => (
            <Path key={a} d="M32 54L24.5 14Q32 7 39.5 14Z" transform={`rotate(${a} 32 54) translate(0 5)`} fill={i % 2 ? '#FFD95E' : RED} {...line} strokeWidth={2.5} />
          ))}
          <Circle cx={32} cy={54} r={6} fill={INK} {...line} />
        </G>
      ),
    },
    ucl: { // A big-handled cup under the night sky
      face: '#BDB2F5', edge: '#6A5CB0',
      art: (
        <>
          <Path d="M22 18Q2 12 7 30Q10 42 25 41M42 18Q62 12 57 30Q54 42 39 41" {...line} strokeWidth={5} fill="none" />
          <Path d="M20 14H44Q45 38 36 46V53H28V46Q19 38 20 14Z" fill="#DCE6EE" {...line} />
          <Path d="M26 20Q26 32 29 38" stroke={CHALK} strokeWidth={3.5} strokeLinecap="round" fill="none" />
          <Rect x={21} y={53} width={22} height={7} rx={2} fill={INK} {...line} />
          {star(32, 8, 0.6, '#FFD95E')}
        </>
      ),
    },
    epl: { // A home shirt
      face: '#8FE0B8', edge: '#3C8D66',
      art: (
        <>
          <ShirtArt main={RED} trim={CHALK} />
          <Text x={32} y={47} fontFamily={font.display} fontSize={25} fill={CHALK} textAnchor="middle">9</Text>
        </>
      ),
    },
  },
};

function Trophy() {
  return (
    <>
      <Path d="M18 14H7Q7 32 22 34M46 14H57Q57 32 42 34" {...line} strokeWidth={4} fill="none" />
      <Path d="M16 6H48Q49 34 36 40V48H28V40Q15 34 16 6Z" fill={GOLD} {...line} />
      <Path d="M23 13Q23 25 28 32" stroke={CHALK} strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <Rect x={18} y={48} width={28} height={11} rx={2} fill={INK} {...line} />
      <Line x1={26} y1={53.5} x2={38} y2={53.5} stroke={GOLD} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

export function Emblem({ sport, category, size }: { sport: SportId; category: string; size: number }) {
  return (
    <Svg width={size} height={size} viewBox="-2 -2 68 68">
      {CATEGORY_LOOK[sport][category]?.art}
    </Svg>
  );
}
