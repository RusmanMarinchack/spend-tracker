import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/ui/Button';
import OverviewIcon from '../components/ui/OverviewIcon';
import ReceiptCard from '../components/ui/ReceiptCard';
import { currencySymbols, useFinishOnboarding, useOnboarding } from '../features/onboarding/OnboardingState';
import ScreenBackground from '../components/ui/ScreenBackground';
import { useAppTheme } from '../theme/AppTheme';
import { colors, radius, size, spacing, typography } from '../theme/tokens';

const ukrainianActions = [
  { icon: 'card', title: 'Налаштувати Apple Pay', caption: 'Підключити через «Команди»' },
  { icon: 'camera', title: 'Додати витрату', caption: 'З чека або вручну' },
];

const englishActions = [
  { icon: 'card', title: 'Set up Apple Pay', caption: 'Connect using Shortcuts' },
  { icon: 'camera', title: 'Add an expense', caption: 'From a receipt or manually' },
];

export default function OnboardingFirstExpense() {
  const { theme, palette } = useAppTheme();
  const styles = screenStyles[theme];
  const { preferences } = useOnboarding();
  const english = preferences.language === 'en';
  const actions = english ? englishActions : ukrainianActions;
  const { finish, saving } = useFinishOnboarding();
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const bold = fontsLoaded ? styles.boldFont : styles.boldFallback;
  const regular = fontsLoaded ? styles.regularFont : undefined;

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenBackground palette={palette} />
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={english ? 'Back' : 'Назад'}
            onPress={() => router.dismissTo('/onboarding-language')}
            style={styles.back}
          >
            <OverviewIcon name="left" color={palette.accent} />
          </Pressable>
          <Text accessibilityRole="header" style={[styles.title, bold]}>
            {english ? 'First expense' : 'Перша витрата'}
          </Text>
        </View>

        <View style={styles.receipt}>
          <ReceiptCard
            palette={palette}
            title={english ? 'First entry' : 'Перший запис'}
            caption={english ? 'Monthly expenses' : 'Витрати за місяць'}
            amount={`0 ${currencySymbols[preferences.currency]}`}
            fontsLoaded={fontsLoaded}
          />
        </View>

        <View style={styles.actions}>
          {actions.map(({ icon, title, caption }) => (
            <View
              key={icon}
              accessible
              accessibilityRole="button"
              accessibilityLabel={title}
              accessibilityHint={caption}
              accessibilityState={{ disabled: true }}
              style={styles.action}
            >
              <View style={styles.badge}>
                <OverviewIcon name={icon} color={palette.accent} />
              </View>
              <View style={styles.actionText}>
                <Text style={[styles.value, bold]}>{title}</Text>
                <Text style={[styles.label, regular]}>{caption}</Text>
              </View>
              <OverviewIcon name="right" color={palette.textSecondary} />
            </View>
          ))}
        </View>

        <View style={styles.footer}>
          <View accessible accessibilityLabel={english ? 'Step 3 of 3' : 'Крок 3 із 3'} style={styles.steps}>
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
          </View>
          <Button
            theme={theme}
            label={english ? 'Go to overview' : 'Перейти до огляду'}
            variant="secondary"
            onPress={finish}
            disabled={saving}
            style={styles.overviewButton}
            labelStyle={[styles.buttonLabel, bold]}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const createStyles = (palette) => StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background },
  content: {
    flexGrow: 1,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.screen,
  },
  boldFont: { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' },
  boldFallback: { fontWeight: '700' },
  regularFont: { fontFamily: 'NotoSans_400Regular' },
  header: { flexDirection: 'row', alignItems: 'center' },
  back: {
    minWidth: size.minTouchTarget,
    minHeight: size.minTouchTarget,
    marginLeft: -spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.title,
    fontSize: 34,
    lineHeight: 41,
    color: palette.text,
    flex: 1,
  },
  receipt: { marginTop: spacing.xl },
  actions: { marginTop: 28, gap: spacing.md },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 66,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    borderWidth: size.borderWidth,
    borderColor: palette.border,
    borderRadius: spacing.lg,
    backgroundColor: palette.surface,
  },
  badge: {
    width: 42,
    height: 42,
    borderRadius: radius.field,
    backgroundColor: palette.accentSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: { flex: 1, gap: spacing.xs },
  label: { ...typography.caption, color: palette.textSecondary },
  value: { ...typography.body, color: palette.text },
  footer: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: spacing.xl, gap: 64 },
  steps: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: palette.border },
  activeDot: { width: spacing.lg, backgroundColor: palette.accent },
  overviewButton: {
    minHeight: 54,
    borderRadius: spacing.lg,
  },
  buttonLabel: { fontSize: 17, lineHeight: 24 },
});

const screenStyles = { light: createStyles(colors.light), dark: createStyles(colors.dark) };
