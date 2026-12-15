import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { useTabsWithTriggers } from 'expo-router/ui';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNavigation from '../../components/ui/BottomNavigation';
import ScreenBackground from '../../components/ui/ScreenBackground';
import DashboardPager from '../../features/expenses/DashboardPager';
import { useOnboarding } from '../../features/onboarding/OnboardingState';
import useReduceMotion from '../../hooks/useReduceMotion';
import { useAppTheme } from '../../theme/AppTheme';

const triggers = [
  { type: 'internal', name: 'index', href: '/(dashboard)' },
  { type: 'internal', name: 'history', href: '/(dashboard)/history' },
];

export default function DashboardLayout() {
  const { state, descriptors, navigation, NavigationContent } = useTabsWithTriggers({
    triggers,
    backBehavior: 'initialRoute',
    activityEnabled: false,
  });
  const reduceMotion = useReduceMotion();
  const { palette } = useAppTheme();
  const { completed } = useOnboarding();
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const activePage = state.routes[state.index]?.name === 'history' ? 1 : 0;
  const [pageProgress] = useState(() => new Animated.Value(activePage));
  const waveOffset = useMemo(() => pageProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [12, -12],
    extrapolate: 'clamp',
  }), [pageProgress]);
  const updatePageProgress = useCallback((progress) => {
    pageProgress.setValue(progress);
  }, [pageProgress]);
  const overview = state.routes.find((route) => route.name === 'index');
  const history = state.routes.find((route) => route.name === 'history');
  const overviewMonth = overview?.params?.month ?? '2026-12';

  useEffect(() => {
    if (!completed) return;
    if (activePage === 0 && history?.params?.month !== overviewMonth) {
      navigation.preload('history', { month: overviewMonth });
    } else if (activePage === 1 && !overview) {
      navigation.preload('index');
    }
  }, [activePage, completed, history?.params?.month, navigation, overview, overviewMonth]);

  const openPage = useCallback((page) => {
    if (page === activePage) return;
    if (page === 0) {
      router.navigate('/');
    } else {
      router.navigate({ pathname: '/history', params: { month: overviewMonth } });
    }
  }, [activePage, overviewMonth]);

  const pages = triggers.map(({ name }) => {
    const route = state.routes.find((entry) => entry.name === name);
    const descriptor = descriptors[route?.key ?? name];
    return { name, content: descriptor?.render() };
  });

  return (
    <NavigationContent>
      <View style={styles.screen}>
        <ScreenBackground
          palette={palette}
          wavesStyle={[styles.waves, !reduceMotion && { transform: [{ translateX: waveOffset }] }]}
        />
        <DashboardPager
          activePage={activePage}
          enabled={completed === true}
          onChangePage={openPage}
          onPageProgress={updatePageProgress}
          pages={pages}
          reduceMotion={reduceMotion}
        />
        {completed && (
          <SafeAreaView edges={['bottom', 'left', 'right']}>
            <BottomNavigation
              selected={activePage === 1 ? 'clock' : 'home'}
              palette={palette}
              fontsLoaded={fontsLoaded}
              onOverview={() => openPage(0)}
              onHistory={() => openPage(1)}
            />
          </SafeAreaView>
        )}
      </View>
    </NavigationContent>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  waves: { left: -14, right: -14 },
});
