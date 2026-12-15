import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import BottomSheet from '../../components/ui/BottomSheet';
import Button from '../../components/ui/Button';
import OverviewIcon from '../../components/ui/OverviewIcon';
import useAnimatedAccordion from '../../hooks/useAnimatedAccordion';
import { colors, radius, size, spacing, typography } from '../../theme/tokens';

export const categories = { groceries: 'Продукти', fuel: 'Пальне', cafe: 'Кафе' };
export const emptyFilters = { category: null, method: null };

const fields = [
  { key: 'category', label: 'Категорія', options: [[null, 'Усі категорії'], ...Object.entries(categories)] },
  {
    key: 'method',
    label: 'Спосіб оплати',
    options: [[null, 'Усі способи'], ['Apple Pay', 'Apple Pay'], ['Картка', 'Картка'], ['Готівка', 'Готівка']],
  },
];

export default function HistoryFilters({ filters, theme, fontsLoaded, onApply, onClose }) {
  const [draft, setDraft] = useState(filters);
  const [expanded, setExpanded] = useAnimatedAccordion();
  const palette = colors[theme];
  const bold = fontsLoaded && styles.bold;
  const regular = fontsLoaded && styles.regular;

  return (
    <BottomSheet palette={palette} onClose={onClose}>
      {(dismiss) => (
        <ScrollView bounces={false} contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={[styles.title, bold, { color: palette.text }]}>
            Фільтри
          </Text>
          {fields.map(({ key, label, options }) => {
            const value = options.find(([option]) => option === draft[key])?.[1];
            const open = expanded === key;
            return (
              <View key={key} style={[styles.field, { backgroundColor: palette.surface, borderColor: palette.border }]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={label}
                  accessibilityValue={{ text: value }}
                  accessibilityState={{ expanded: open }}
                  onPress={() => setExpanded(open ? null : key)}
                  style={styles.selector}
                >
                  <View style={styles.fieldText}>
                    <Text style={[typography.caption, regular, { color: palette.textSecondary }]}>{label}</Text>
                    <Text style={[styles.value, bold, { color: palette.text }]}>{value}</Text>
                  </View>
                  <OverviewIcon name={open ? 'down' : 'right'} color={palette.textSecondary} size={size.icon} />
                </Pressable>
                {open && options.map(([option, name]) => (
                  <Pressable
                    key={name}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: option === draft[key] }}
                    onPress={() => {
                      setDraft((current) => ({ ...current, [key]: option }));
                      setExpanded(null);
                    }}
                    style={[
                      styles.option,
                      { borderColor: palette.border },
                      option === draft[key] && { backgroundColor: palette.accentSubtle },
                    ]}
                  >
                    <Text style={[typography.label, regular, { color: palette.text }]}>{name}</Text>
                  </Pressable>
                ))}
              </View>
            );
          })}
          <View style={styles.actions}>
            <Button label="Застосувати" theme={theme} onPress={() => dismiss(() => onApply(draft))} style={styles.button} labelStyle={bold} />
            <Button
              label="Скинути фільтри"
              theme={theme}
              variant="secondary"
              onPress={() => dismiss(() => onApply(emptyFilters))}
              style={styles.button}
              labelStyle={bold}
            />
          </View>
        </ScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.screen, paddingTop: spacing.xs, paddingBottom: 44, gap: spacing.sm },
  title: { ...typography.title, fontSize: 26, lineHeight: 34 },
  bold: { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' },
  regular: { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' },
  field: { borderRadius: radius.field, borderWidth: size.borderWidth, overflow: 'hidden' },
  selector: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 54,
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  fieldText: { flex: 1, gap: spacing.xs },
  value: { ...typography.body, fontWeight: '700' },
  option: {
    minHeight: size.minTouchTarget,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderTopWidth: size.borderWidth,
  },
  actions: { marginTop: spacing.screen, gap: spacing.md },
  button: { minHeight: 48, borderRadius: radius.field },
});
