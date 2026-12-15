import { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo, Animated, Easing, Modal, Pressable, StyleSheet, View, useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { radius, spacing } from '../../theme/tokens';

export default function BottomSheet({ palette, onClose, children }) {
  const [progress] = useState(() => new Animated.Value(0));
  const closing = useRef(false);
  const reduceMotion = useRef(false);
  const { height } = useWindowDimensions();
  const slide = progress.interpolate({ inputRange: [0, 1], outputRange: [height, 0] });

  useEffect(() => () => progress.stopAnimation(), [progress]);

  function animate(toValue, duration, onComplete) {
    Animated.timing(progress, {
      toValue,
      duration: reduceMotion.current ? 0 : duration,
      easing: toValue === 1 ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) onComplete?.();
    });
  }

  async function show() {
    reduceMotion.current = await AccessibilityInfo.isReduceMotionEnabled().catch(() => false);
    if (!closing.current) animate(1, 280);
  }

  function dismiss(onComplete) {
    if (closing.current) return;
    closing.current = true;
    animate(0, 210, onComplete);
  }

  const close = () => dismiss(onClose);

  return (
    <Modal transparent onShow={show} onRequestClose={close}>
      <View style={styles.overlay}>
        <Animated.View
          pointerEvents="none"
          style={[StyleSheet.absoluteFill, { backgroundColor: palette.overlay, opacity: progress }]}
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Закрити"
          onPress={close}
          style={StyleSheet.absoluteFill}
        />
        <Animated.View style={[
          styles.sheet,
          { backgroundColor: palette.background, transform: [{ translateY: slide }] },
        ]}>
          <SafeAreaView edges={['bottom', 'left', 'right']} accessibilityViewIsModal style={styles.sheetContent}>
            <View style={[styles.handle, { backgroundColor: palette.border }]} />
            {children(dismiss)}
          </SafeAreaView>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '90%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
  },
  sheetContent: { flexShrink: 1 },
  handle: {
    width: 56,
    height: 5,
    borderRadius: radius.pill,
    alignSelf: 'center',
    marginTop: spacing.md,
  },
});
