import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, LayoutAnimation } from 'react-native';

export default function useAnimatedAccordion() {
  const [expanded, setExpanded] = useState(null);
  const reduceMotion = useRef(true);

  useEffect(() => {
    let mounted = true;
    const update = (enabled) => {
      if (mounted) reduceMotion.current = enabled;
    };
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', update);
    AccessibilityInfo.isReduceMotionEnabled().then(update).catch(() => {});
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  function select(next) {
    if (next === expanded) return;
    if (!reduceMotion.current) LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(next);
  }

  return [expanded, select];
}
