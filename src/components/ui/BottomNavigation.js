import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';

import OverviewIcon from './OverviewIcon';
import { radius, size, spacing, typography } from '../../theme/tokens';

const tabs = [
  { label: 'Огляд', icon: 'home' },
  { label: 'Історія', icon: 'clock' },
  { label: 'Налаштування', icon: 'settings' },
];

export default function BottomNavigation({ selected, palette, fontsLoaded, onOverview, onHistory }) {
  const styles = createStyles(palette, fontsLoaded);
  const [width, setWidth] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [offset] = useState(() => new Animated.Value(0));
  const tabWidth = width / tabs.length;
  const currentPosition = selected === 'clock' ? tabWidth : 0;

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (active) setReduceMotion(enabled);
    }).catch(() => {});
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      offset.setValue(currentPosition);
      return;
    }
    const animation = Animated.spring(offset, {
      toValue: currentPosition,
      damping: 22,
      stiffness: 240,
      mass: 0.75,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [currentPosition, offset, reduceMotion]);

  function settle(target) {
    if (reduceMotion) {
      offset.setValue(target);
    } else {
      Animated.timing(offset, { toValue: target, duration: 170, useNativeDriver: true }).start();
    }
  }

  const drag = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_, { dx, dy }) =>
      tabWidth > 0 && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy),
    onPanResponderGrant: () => offset.stopAnimation(),
    onPanResponderMove: (_, { dx }) => {
      offset.setValue(Math.max(0, Math.min(tabWidth, currentPosition + dx)));
    },
    onPanResponderRelease: (_, { dx, vx }) => {
      const target = currentPosition + dx + vx * 30 >= tabWidth / 2 ? tabWidth : 0;
      const changeTab = target === 0 ? onOverview : onHistory;
      if (target === currentPosition || !changeTab) {
        settle(currentPosition);
      } else {
        changeTab();
      }
    },
    onPanResponderTerminate: () => settle(currentPosition),
  });

  return (
    <View accessibilityRole="tablist" style={styles.tabBar}>
      <View style={styles.track} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        <Animated.View
          pointerEvents="none"
          style={[styles.activeTab, { width: tabWidth, transform: [{ translateX: offset }] }]}
        />
        {tabs.map(({ label, icon }) => {
          const active = selected === icon;
          const onPress = icon === 'home' ? onOverview : icon === 'clock' ? onHistory : undefined;
          return (
            <View key={label} style={styles.slot} {...(active ? drag.panHandlers : {})}>
              <Pressable
                accessibilityLabel={label}
                accessibilityRole="tab"
                accessibilityState={{ selected: active, disabled: icon === 'settings' }}
                disabled={icon === 'settings'}
                onPress={onPress}
                style={styles.tab}
              >
                <OverviewIcon name={icon} color={active ? palette.accent : palette.textSecondary} />
                <Text style={[styles.tabLabel, active && styles.activeTabLabel]}>{label}</Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function createStyles(palette, fontsLoaded) {
  const regular = fontsLoaded ? { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' } : { fontWeight: '400' };
  const bold = fontsLoaded ? { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' } : { fontWeight: '700' };

  return StyleSheet.create({
    tabBar: {
      flexDirection: 'row',
      minHeight: 70,
      marginHorizontal: spacing.lg,
      marginBottom: spacing.sm,
      padding: spacing.xs,
      borderWidth: size.borderWidth,
      borderColor: palette.border,
      borderRadius: radius.card,
      backgroundColor: palette.surface,
    },
    track: { flex: 1, flexDirection: 'row' },
    slot: { flex: 1 },
    tab: {
      flex: 1,
      minHeight: size.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
      borderRadius: spacing.lg,
      padding: spacing.xs,
    },
    activeTab: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      borderRadius: spacing.lg,
      backgroundColor: palette.accentSubtle,
    },
    tabLabel: { ...typography.tabLabel, ...regular, color: palette.text, textAlign: 'center' },
    activeTabLabel: { ...bold, color: palette.accent },
  });
}
