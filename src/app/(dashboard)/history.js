import { NotoSans_400Regular, NotoSans_700Bold } from '@expo-google-fonts/noto-sans';
import { useFonts } from 'expo-font';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BottomSheet from '../../components/ui/BottomSheet';
import Button from '../../components/ui/Button';
import OverviewIcon from '../../components/ui/OverviewIcon';
import PurchaseCard from '../../components/ui/PurchaseCard';
import HistoryFilters, { categories, emptyFilters } from '../../features/expenses/HistoryFilters';
import { decemberDraft, months } from '../../features/expenses/purchases';
import { useAppTheme } from '../../theme/AppTheme';
import { radius, size, spacing, typography } from '../../theme/tokens';

export default function HistoryScreen() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [monthOpen, setMonthOpen] = useState(false);
  const [filters, setFilters] = useState(emptyFilters);
  const { category, method } = filters;
  const { month } = useLocalSearchParams();
  const { theme, palette } = useAppTheme();
  const [fontsLoaded] = useFonts({ NotoSans_400Regular, NotoSans_700Bold });
  const dark = theme === 'dark';
  const currentMonth = month === '2026-11' ? '2026-11' : '2026-12';
  const { title, purchases } = months[currentMonth];
  const entries = currentMonth === '2026-12' ? [...purchases, decemberDraft] : purchases;
  const visible = entries.filter((purchase) =>
    (!category || purchase.category === category) && (!method || purchase.method === method),
  );
  const bold = fontsLoaded && styles.bold;
  const regular = fontsLoaded && styles.regular;
  const sections = Array.from(
    new Set(visible.map(({ date }) => date)),
    (date) => ({ title: date, data: visible.filter((purchase) => purchase.date === date) }),
  );

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.screen}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <View style={styles.header}>
        <Text accessibilityRole="header" style={[styles.title, bold, { color: palette.text }]}>
          Історія
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Додати витрату"
          disabled
          style={[styles.add, { backgroundColor: palette.accent }]}
        >
          <OverviewIcon name="plus" color={palette.onAccent} size={28} />
        </Pressable>
      </View>

      <SectionList
        sections={sections}
        contentContainerStyle={styles.content}
        keyExtractor={(purchase) => purchase.id}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={(
          <View style={styles.controls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Місяць"
              accessibilityValue={{ text: title }}
              onPress={() => setMonthOpen(true)}
              style={[styles.month, { backgroundColor: palette.accentSubtle }]}
            >
              <Text style={[typography.body, bold, { color: palette.text }]}>{title}</Text>
              <View pointerEvents="none" style={styles.monthIcon}>
                <OverviewIcon name="down" color={palette.accent} size={size.icon} />
              </View>
            </Pressable>
            <Button
              label="Фільтри"
              theme={theme}
              variant="secondary"
              labelStyle={bold}
              onPress={() => setFiltersOpen(true)}
            />
          </View>
        )}
        renderSectionHeader={({ section }) => (
          <Text accessibilityRole="header" style={[styles.date, bold, { color: palette.accent }]}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <PurchaseCard purchase={item} detail={item.draft ? `${item.method} · чернетка` : `${categories[item.category]} · ${item.method}`} palette={palette} fontsLoaded={fontsLoaded} />
          </View>
        )}
        ListEmptyComponent={(
          <View style={[styles.empty, { backgroundColor: palette.accentSubtle }]}>
            <OverviewIcon name="clock" color={palette.accent} />
            <Text style={[styles.emptyText, regular, { color: palette.text }]}>
              {category || method ? 'За цими фільтрами покупок немає' : 'За цей місяць покупок ще немає'}
            </Text>
          </View>
        )}
      />
      {monthOpen && (
        <BottomSheet palette={palette} onClose={() => setMonthOpen(false)}>
          {(dismiss) => (
            <ScrollView bounces={false} contentContainerStyle={styles.monthOptions}>
              <Text accessibilityRole="header" style={[styles.title, bold, { color: palette.text }]}>
                Місяць
              </Text>
              {Object.entries(months).map(([value, period]) => (
                <Button
                  key={value}
                  label={period.title}
                  theme={theme}
                  variant={value === currentMonth ? 'primary' : 'secondary'}
                  labelStyle={bold}
                  onPress={() => dismiss(() => {
                    router.setParams({ month: value });
                    setMonthOpen(false);
                  })}
                />
              ))}
            </ScrollView>
          )}
        </BottomSheet>
      )}
      {filtersOpen && (
        <HistoryFilters
          filters={filters}
          theme={dark ? 'dark' : 'light'}
          fontsLoaded={fontsLoaded}
          onApply={(next) => {
            setFilters(next);
            setFiltersOpen(false);
          }}
          onClose={() => setFiltersOpen(false)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.md,
  },
  add: {
    width: 48,
    height: 48,
    borderRadius: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { ...typography.title, fontSize: 34, lineHeight: 41 },
  bold: { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' },
  regular: { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' },
  content: { paddingHorizontal: spacing.screen, paddingBottom: spacing.xl },
  controls: { gap: spacing.md },
  month: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    paddingHorizontal: size.minTouchTarget,
    borderRadius: radius.field,
  },
  monthOptions: { padding: spacing.screen, gap: spacing.md },
  monthIcon: { position: 'absolute', right: spacing.md },
  date: { ...typography.sectionTitle, marginTop: spacing.lg, marginBottom: spacing.sm },
  row: { flexDirection: 'row', marginBottom: spacing.sm },
  empty: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.lg,
    borderRadius: radius.field,
  },
  emptyText: { ...typography.body, flex: 1 },
});
