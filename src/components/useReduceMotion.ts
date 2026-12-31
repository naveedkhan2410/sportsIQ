import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

// Remembered between screens, so an entrance animation knows the setting on its first frame.
let known = false;

export function useReduceMotion(): boolean {
  const [reduce, setReduce] = useState(known);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => {
      known = v;
      if (live) setReduce(v);
    });
    return () => { live = false; };
  }, []);
  return reduce;
}
