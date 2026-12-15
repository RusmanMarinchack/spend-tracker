import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { Link, Redirect, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Button from '../../components/ui/Button';
import OverviewIcon from '../../components/ui/OverviewIcon';
import PurchaseCard from '../../components/ui/PurchaseCard';
import ReceiptCard from '../../components/ui/ReceiptCard';
import { months } from '../../features/expenses/purchases';
import { useOnboarding } from '../../features/onboarding/OnboardingState';
import BackgroundWaves from '../../components/ui/BackgroundWaves';
import { useAppTheme } from '../../theme/AppTheme';
import { colors, radius, size, spacing, typography } from '../../theme/tokens';

export default function OverviewRoute() {
  const { completed } = useOnboarding();

  if (completed === null) {
    return <View style={stylesWhileLoading} />;
  }

  return completed ? <OverviewScreen /> : <Redirect href="/onboarding" />;
}

const stylesWhileLoading = { flex: 1, backgroundColor: colors.light.background };

function OverviewScreen() {
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const { theme, setTheme, palette } = useAppTheme();
  const [transitionColor, setTransitionColor] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(true);
  const [transitionOpacity] = useState(() => new Animated.Value(0));
  const { month: selectedMonth } = useLocalSearchParams();
  const showDecember = selectedMonth !== '2026-11';
  const styles = fontsLoaded ? overviewStyles[theme] : fallbackStyles[theme];
  const month = showDecember ? '2026-12' : '2026-11';
  const { title: monthTitle, purchases } = months[month];

  function openHistory() {
    router.navigate({ pathname: '/history', params: { month } });
  }

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (active) setReduceMotion(enabled);
    }).catch(() => {});

    return () => {
      active = false;
      subscription.remove();
      transitionOpacity.stopAnimation();
    };
  }, [transitionOpacity]);

  function toggleTheme() {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    transitionOpacity.stopAnimation();
    if (reduceMotion) {
      setTransitionColor(null);
      return;
    }

    transitionOpacity.setValue(1);
    setTransitionColor(palette.background);
    Animated.timing(transitionOpacity, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
      isInteraction: false,
    }).start(({ finished }) => {
      if (finished) setTransitionColor(null);
    });
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.header, styles.previewToolbar]}>
          <Link href="/base-styles" style={styles.link}>Базові стилі</Link>
          <Button
            label={theme === 'light' ? 'Темна тема' : 'Світла тема'}
            theme={theme}
            variant="text"
            labelStyle={styles.previewLabel}
            onPress={toggleTheme}
          />
        </View>

        <View style={[styles.header, styles.titleHeader]}>
          <Text accessibilityRole="header" style={styles.title}>Витрати</Text>
          <View
            accessible
            accessibilityLabel="Додати витрату"
            accessibilityRole="button"
            accessibilityState={{ disabled: true }}
            style={styles.add}
          >
            <OverviewIcon name="plus" color={palette.onAccent} />
          </View>
        </View>

        <ReceiptCard
          backdrop={<BackgroundWaves palette={palette} behindReceipt />}
          title={monthTitle}
          caption="Витрати за місяць"
          amount={showDecember ? '8 420 ₴' : '0 ₴'}
          palette={palette}
          fontsLoaded={fontsLoaded}
          titleHint="Перемикає демонстраційний місяць"
          onTitlePress={() => router.setParams({ month: showDecember ? '2026-11' : '2026-12' })}
        />

        <View style={styles.applePay}>
          <View style={styles.badge}>
            <OverviewIcon name="card" color={palette.accent} />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.label}>Автозапис Apple Pay</Text>
            {!showDecember && <Text style={styles.caption}>Потрібне налаштування</Text>}
          </View>
          {showDecember && (
            <View accessible accessibilityLabel="Останній запис 2 грудня" style={styles.applePayStatus} />
          )}
          <OverviewIcon name="right" color={palette.textSecondary} size={size.iconLarge} />
        </View>

        <View style={styles.header}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Останні покупки
          </Text>
          {purchases.length > 0 && (
            <Pressable
              accessibilityLabel="Усі покупки"
              accessibilityRole="button"
              onPress={openHistory}
              style={styles.allPurchases}
            >
              <Text style={styles.emptyTitle}>Усі</Text>
              <OverviewIcon name="next" color={palette.accent} size={size.iconSmall} />
            </Pressable>
          )}
        </View>
        {purchases.length > 0 ? (
          <View style={styles.purchases}>
            <View style={styles.timeline} />
            {purchases.map((purchase) => (
              <View key={purchase.id} style={styles.purchaseLine}>
                <View style={styles.timelineDot} />
                <PurchaseCard purchase={purchase} palette={palette} fontsLoaded={fontsLoaded} compact />
              </View>
            ))}
          </View>
        ) : (
          <>
            <View style={styles.empty}>
              <OverviewIcon name="clock" color={palette.accent} />
              <View style={styles.rowText}>
                <Text style={styles.emptyTitle}>Покупок ще немає</Text>
                <Text style={styles.caption}>
                  Додай витрату вручну або відскануй чек.
                </Text>
              </View>
            </View>
            <Button label="Додати першу витрату" theme={theme} labelStyle={styles.buttonLabel} disabled />
          </>
        )}
      </ScrollView>
      {transitionColor && (
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: transitionColor, opacity: transitionOpacity },
          ]}
        />
      )}
    </SafeAreaView>
  );
}

function createOverviewStyles(palette, fontsLoaded = false) {
  const regular = fontsLoaded
    ? { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' }
    : { fontWeight: '400' };
  const bold = fontsLoaded
    ? { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' }
    : { fontWeight: '700' };

  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    content: {
      paddingHorizontal: spacing.screen,
      paddingBottom: spacing.xl,
      gap: spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    titleHeader: { zIndex: 1 },
    previewToolbar: { marginTop: -spacing.xs, marginBottom: -spacing.lg },
    title: { ...typography.title, ...bold, fontSize: 38, lineHeight: 46, color: palette.text, flexShrink: 1 },
    sectionTitle: { ...typography.sectionTitle, ...bold, fontSize: 21, lineHeight: 27, color: palette.text, flexShrink: 1 },
    label: { ...typography.label, ...bold, fontSize: 16, lineHeight: 21, color: palette.text },
    caption: { ...typography.caption, ...regular, color: palette.textSecondary },
    buttonLabel: bold,
    previewLabel: { ...typography.caption, ...bold },
    add: {
      width: 48,
      height: 48,
      borderRadius: spacing.lg,
      backgroundColor: palette.accent,
      alignItems: 'center',
      justifyContent: 'center',
    },
    applePay: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: size.borderWidth,
      borderColor: palette.border,
      borderRadius: spacing.lg,
      backgroundColor: palette.surface,
      marginTop: -spacing.xs,
      minHeight: 50,
      paddingHorizontal: spacing.sm,
      gap: spacing.md,
    },
    applePayStatus: { width: spacing.sm, height: spacing.sm, borderRadius: radius.pill, backgroundColor: palette.success },
    rowText: { flex: 1, gap: spacing.xs },
    allPurchases: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
    empty: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: palette.accentSubtle,
      borderRadius: radius.field,
      padding: spacing.lg,
      gap: spacing.sm,
    },
    emptyTitle: { ...typography.label, ...bold, color: palette.accent },
    link: {
      ...typography.caption,
      ...bold,
      alignSelf: 'flex-start',
      color: palette.accent,
      paddingVertical: (size.minTouchTarget - typography.caption.lineHeight) / 2,
      textDecorationLine: 'underline',
    },
    purchases: {
      marginTop: -spacing.xs,
      gap: spacing.sm,
    },
    timeline: {
      position: 'absolute',
      top: 29,
      bottom: 29,
      left: spacing.xs,
      width: size.borderWidth,
      backgroundColor: palette.accent,
    },
    purchaseLine: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    timelineDot: {
      width: spacing.sm + size.borderWidth,
      height: spacing.sm + size.borderWidth,
      borderRadius: radius.pill,
      borderWidth: size.borderWidth,
      borderColor: palette.accent,
      backgroundColor: palette.accentSubtle,
    },
    badge: {
      width: 38,
      height: 38,
      borderRadius: radius.button,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
}

const overviewStyles = {
  light: createOverviewStyles(colors.light, true),
  dark: createOverviewStyles(colors.dark, true),
};

const fallbackStyles = {
  light: createOverviewStyles(colors.light),
  dark: createOverviewStyles(colors.dark),
};
