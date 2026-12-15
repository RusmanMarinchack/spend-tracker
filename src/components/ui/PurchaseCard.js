import { StyleSheet, Text, View } from 'react-native';

import OverviewIcon from './OverviewIcon';
import { categoryColors, radius, size, spacing, typography } from '../../theme/tokens';

export default function PurchaseCard({ purchase, palette, fontsLoaded, compact, detail }) {
  const category = categoryColors[purchase.category];
  const regular = fontsLoaded && styles.regular;
  const bold = fontsLoaded && styles.bold;

  return (
    <View style={[styles.card, compact && styles.compact, { backgroundColor: palette.surface, borderColor: palette.border }]}>
      <View style={[styles.badge, { backgroundColor: category.background }]}>
        <OverviewIcon name={purchase.icon} color={category.icon} />
      </View>
      <View style={styles.details}>
        {compact && (
          <Text style={[typography.caption, regular, { color: palette.textSecondary }]}>{purchase.date}</Text>
        )}
        <Text style={[styles.name, bold, { color: palette.text }]}>{purchase.name}</Text>
        {!compact && (
          <Text style={[typography.caption, regular, { color: palette.textSecondary }]}>
            {detail ?? purchase.method}
          </Text>
        )}
      </View>
      <Text style={[styles.amount, compact && styles.compactAmount, bold, { color: purchase.draft ? palette.warning : palette.expense }]}>{purchase.amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    alignContent: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    minHeight: 64,
    borderWidth: size.borderWidth,
    borderRadius: spacing.lg,
  },
  compact: { minHeight: 57, padding: spacing.xs, paddingEnd: spacing.sm },
  badge: {
    width: 40,
    height: 40,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
  },
  details: { flexGrow: 1, flexBasis: 100 },
  name: { ...typography.label, fontSize: 16, lineHeight: 21, fontWeight: '700' },
  amount: { ...typography.rowAmount, marginStart: 'auto' },
  compactAmount: { fontSize: 16, lineHeight: 21 },
  regular: { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' },
  bold: { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' },
});
