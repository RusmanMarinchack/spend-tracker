import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/ui/Button';
import ReceiptCard from '../components/ui/ReceiptCard';
import { useFinishOnboarding } from '../features/onboarding/OnboardingState';
import ScreenBackground from '../components/ui/ScreenBackground';
import { useAppTheme } from '../theme/AppTheme';
import { colors, radius, spacing, typography } from '../theme/tokens';


export default function OnboardingIntro() {
  const { theme, palette } = useAppTheme();
  const styles = screenStyles[theme];
  const { finish, saving } = useFinishOnboarding();
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const bold = fontsLoaded ? styles.boldFont : styles.boldFallback;
  const regular = fontsLoaded ? styles.regularFont : undefined;

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenBackground palette={palette} />
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.brand, bold]}>SpendTracker</Text>

        <ReceiptCard
          palette={palette}
          title="Грудень 2026"
          caption="Приклад місячного підсумку"
          amount="8 420 ₴"
          fontsLoaded={fontsLoaded}
        />

        <Text accessibilityRole="header" style={[styles.title, bold]}>
          Твої витрати{'\n'}в одному журналі
        </Text>
        <Text style={[styles.description, regular]}>
          Записуй покупки телефоном, з чека або вручну. Наприкінці місяця
          всі витрати будуть під рукою.
        </Text>

        <View style={styles.footer}>
          <View accessible accessibilityLabel="Крок 1 із 3" style={styles.steps}>
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
          <View style={styles.actions}>
            <Button
              theme={theme}
              label="Почати"
              style={styles.button}
              labelStyle={[styles.buttonLabel, bold]}
              onPress={() => router.push('/onboarding-language')}
            />
            <Button
              theme={theme}
              label="Пропустити вступ"
              variant="secondary"
              style={styles.button}
              labelStyle={[styles.buttonLabel, bold]}
              onPress={finish}
              disabled={saving}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (palette) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.screen,
    paddingTop: 48,
    paddingBottom: spacing.sm,
  },
  boldFont: { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' },
  boldFallback: { fontWeight: '700' },
  regularFont: { fontFamily: 'NotoSans_400Regular' },
  brand: {
    color: palette.accent,
    fontSize: 25,
    lineHeight: 34,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.title,
    fontSize: 32,
    lineHeight: 41,
    color: palette.text,
    textAlign: 'center',
    marginTop: 36,
  },
  description: {
    ...typography.body,
    color: palette.textSecondary,
    marginTop: spacing.screen,
    marginHorizontal: spacing.screen,
  },
  footer: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: spacing.xl, gap: spacing.lg },
  steps: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: palette.border },
  activeDot: { width: spacing.lg, backgroundColor: palette.accent },
  actions: { gap: spacing.sm },
  button: { minHeight: 54, borderRadius: spacing.lg },
  buttonLabel: { fontSize: 17, lineHeight: 24 },
});

const screenStyles = { light: createStyles(colors.light), dark: createStyles(colors.dark) };
