import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router, Tabs, usePathname } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomNavigation from '../../components/ui/BottomNavigation';
import { useOnboarding } from '../../features/onboarding/OnboardingState';
import ScreenBackground from '../../components/ui/ScreenBackground';
import { useAppTheme } from '../../theme/AppTheme';

export default function DashboardLayout() {
  const pathname = usePathname();
  const { palette } = useAppTheme();
  const { completed } = useOnboarding();
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });

  return (
    <View style={styles.screen}>
      <ScreenBackground palette={palette} showWaves={pathname !== '/'} />
      <Tabs
        initialRouteName="index"
        backBehavior="initialRoute"
        screenOptions={{ headerShown: false, animation: 'none', sceneStyle: styles.scene }}
        tabBar={({ state }) => {
          if (!completed) return null;

          const activeRoute = state.routes[state.index].name;
          const overview = state.routes.find((route) => route.name === 'index');
          return (
            <SafeAreaView edges={['bottom', 'left', 'right']}>
              <BottomNavigation
                selected={activeRoute === 'history' ? 'clock' : 'home'}
                palette={palette}
                fontsLoaded={fontsLoaded}
                onOverview={() => {
                  if (activeRoute !== 'index') router.navigate('/');
                }}
                onHistory={() => {
                  if (activeRoute !== 'history') {
                    router.navigate({
                      pathname: '/history',
                      params: { month: overview?.params?.month ?? '2026-12' },
                    });
                  }
                }}
              />
            </SafeAreaView>
          );
        }}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="history" />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scene: { backgroundColor: 'transparent' },
});
