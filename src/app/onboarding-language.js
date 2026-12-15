import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../components/ui/Button';
import OverviewIcon from '../components/ui/OverviewIcon';
import useAnimatedAccordion from '../hooks/useAnimatedAccordion';
import { useOnboarding } from '../features/onboarding/OnboardingState';
import ScreenBackground from '../components/ui/ScreenBackground';
import { useAppTheme } from '../theme/AppTheme';
import { colors, radius, size, spacing, typography } from '../theme/tokens';

const languages = { uk: 'Українська', en: 'English' };
const currencies = {
  uk: { UAH: 'Гривня · UAH', USD: 'Долар США · USD', EUR: 'Євро · EUR' },
  en: { UAH: 'Ukrainian hryvnia · UAH', USD: 'US dollar · USD', EUR: 'Euro · EUR' },
};

export default function OnboardingLanguage() {
  const { theme, palette } = useAppTheme();
  const styles = screenStyles[theme];
  const { preferences, savePreferences } = useOnboarding();
  const [selection, setSelection] = useState(preferences);
  const [expanded, setExpanded] = useAnimatedAccordion();
  const [saving, setSaving] = useState(false);
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const bold = fontsLoaded ? styles.boldFont : styles.boldFallback;
  const regular = fontsLoaded ? styles.regularFont : undefined;
  const english = selection.language === 'en';
  const fields = [
    { key: 'language', label: english ? 'App language' : 'Мова інтерфейсу', options: languages },
    { key: 'currency', label: english ? 'Default currency' : 'Основна валюта', options: currencies[selection.language] },
  ];

  async function continueOnboarding() {
    if (saving) return;
    setSaving(true);
    try {
      await savePreferences(selection);
      router.push('/onboarding-first-expense');
    } catch {
      Alert.alert(english ? 'Could not save' : 'Не вдалося зберегти',
        english ? 'Try again.' : 'Спробуй ще раз.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScreenBackground palette={palette} />
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={english ? 'Back' : 'Назад'}
            onPress={() => router.dismissTo('/onboarding')}
            style={styles.back}
          >
            <OverviewIcon name="left" color={palette.accent} />
          </Pressable>
          <Text accessibilityRole="header" style={[styles.title, bold]}>
            {english ? 'Language and currency' : 'Мова й валюта'}
          </Text>
        </View>

        <View style={styles.preferences}>
          {fields.map(({ key, label, options }) => (
            <View key={key} style={styles.field}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={label}
                accessibilityValue={{ text: options[selection[key]] }}
                accessibilityState={{ expanded: expanded === key }}
                disabled={saving}
                onPress={() => setExpanded(expanded === key ? null : key)}
                style={styles.preference}
              >
                <View style={styles.preferenceText}>
                  <Text style={[styles.label, regular]}>{label}</Text>
                  <Text style={[styles.value, bold]}>{options[selection[key]]}</Text>
                </View>
                <OverviewIcon name={expanded === key ? 'down' : 'right'} color={palette.textSecondary} />
              </Pressable>
              {expanded === key && (
                <View accessibilityRole="radiogroup" accessibilityLabel={label} style={styles.options}>
                  {Object.entries(options).map(([value, name]) => (
                    <Pressable
                      key={value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selection[key] === value }}
                      disabled={saving}
                      onPress={() => {
                        setSelection((current) => ({ ...current, [key]: value }));
                        setExpanded(null);
                      }}
                      style={[styles.option, selection[key] === value && styles.selected]}
                    >
                      <Text style={[styles.value, regular]}>{name}</Text>
                      {selection[key] === value && <Text style={styles.check}>✓</Text>}
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          ))}
        </View>

        <Text style={[styles.description, regular]}>
          {english
            ? 'Choose a language and a default currency for your expenses.'
            : 'Вибери мову й основну валюту для своїх витрат.'}
        </Text>

        <View style={styles.footer}>
          <View accessible accessibilityLabel={english ? 'Step 2 of 3' : 'Крок 2 із 3'} style={styles.steps}>
            <View style={styles.dot} />
            <View style={[styles.dot, styles.activeDot]} />
            <View style={styles.dot} />
          </View>
          <Button
            theme={theme}
            label={english ? 'Continue' : 'Продовжити'}
            onPress={continueOnboarding}
            disabled={saving}
            style={styles.continueButton}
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
  preferences: { marginTop: 48, gap: spacing.lg },
  preference: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    borderWidth: size.borderWidth,
    borderColor: palette.border,
    borderRadius: spacing.lg,
    backgroundColor: palette.surface,
  },
  field: { gap: spacing.xs },
  options: { gap: spacing.xs },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: size.minTouchTarget,
    paddingHorizontal: spacing.md,
    borderRadius: radius.field,
    backgroundColor: palette.surface,
  },
  selected: { backgroundColor: palette.accentSubtle },
  check: { color: palette.accent },
  preferenceText: { flex: 1, gap: spacing.xs },
  label: { ...typography.caption, color: palette.textSecondary },
  value: { ...typography.body, color: palette.text },
  description: {
    ...typography.body,
    color: palette.textSecondary,
    marginTop: 32,
    marginHorizontal: spacing.xs,
  },
  footer: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: spacing.xl, gap: 64 },
  steps: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: spacing.sm },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: palette.border },
  activeDot: { width: spacing.lg, backgroundColor: palette.accent },
  continueButton: {
    minHeight: 54,
    borderRadius: spacing.lg,
    backgroundColor: palette.accent,
    borderColor: palette.accent,
  },
  buttonLabel: { fontSize: 17, lineHeight: 24, color: palette.onAccent },
});

const screenStyles = { light: createStyles(colors.light), dark: createStyles(colors.dark) };
