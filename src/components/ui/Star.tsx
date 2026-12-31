import Svg, { Path } from 'react-native-svg';
import { color } from '../../theme';

export function Star({ size = 22, fill = color.sun }: { size?: number; fill?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 2.2l2.9 6.2 6.8.8-5 4.6 1.3 6.7L12 17.2l-6 3.3 1.3-6.7-5-4.6 6.8-.8z"
        fill={fill} stroke={fill} strokeWidth={1.6} strokeLinejoin="round"
      />
    </Svg>
  );
}
