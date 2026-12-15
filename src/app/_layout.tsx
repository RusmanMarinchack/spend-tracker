import { Stack } from 'expo-router';

import { AppThemeProvider, useAppTheme } from '../theme/AppTheme';
import { OnboardingProvider } from '../features/onboarding/OnboardingState';

export default function RootLayout() {
  return (
    <AppThemeProvider>
      <OnboardingProvider>
        <AppStack />
      </OnboardingProvider>
    </AppThemeProvider>
  );
}

function AppStack() {
  const { palette } = useAppTheme();
  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: palette.background } }}>
      <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding-language" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding-first-expense" options={{ headerShown: false }} />
    </Stack>
  );
}
