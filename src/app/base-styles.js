import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import Button from '../components/ui/Button';
import ScreenBackground from '../components/ui/ScreenBackground';
import { useAppTheme } from '../theme/AppTheme';
import { categoryColors, radius, size, spacing, typography } from '../theme/tokens';

export default function BaseStyles() {
  const { theme, setTheme, palette } = useAppTheme();
  const [lastPressed, setLastPressed] = useState(null);
  const isDark = theme === 'dark';
  const textColor = { color: palette.text };
  const swatches = [
    ...Object.entries(palette),
    ...Object.entries(categoryColors).flatMap(([name, category]) => [
      [name, category.background],
      [name + 'Icon', category.icon],
    ]),
  ];

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <ScreenBackground palette={palette} />
      <ScrollView contentContainerStyle={styles.content}>
        <Stack.Screen options={{
          title: 'Базові стилі',
          headerStyle: { backgroundColor: palette.surface },
          headerTintColor: palette.text,
        }} />
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Link href="/onboarding" style={[typography.label, { color: palette.accent }]}>
          Переглянути вступ
        </Link>
        <Button
          label={isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
          theme={theme}
          variant="secondary"
          onPress={() => setTheme(isDark ? 'light' : 'dark')}
        />

        <Text style={[typography.sectionTitle, textColor]}>Кольори</Text>
        {swatches.map(([name, value]) => (
          <View key={name} style={styles.sampleRow}>
            <View style={[styles.swatch, { backgroundColor: value, borderColor: palette.border }]} />
            <Text style={[typography.caption, textColor]}>{name} · {value}</Text>
          </View>
        ))}

        <Text style={[typography.sectionTitle, textColor]}>Типографіка</Text>
        {Object.entries(typography).map(([name, style]) => (
          <Text key={name} style={[style, textColor]}>
            {name === 'amount' || name === 'rowAmount' ? '8 420,00 ₴' : name}
          </Text>
        ))}

        <Text style={[typography.sectionTitle, textColor]}>Відступи й радіуси</Text>
        {Object.entries(spacing).map(([name, value]) => (
          <View key={name} style={styles.sampleRow}>
            <View style={{ width: value, height: spacing.sm, backgroundColor: palette.accent }} />
            <Text style={[typography.caption, textColor]}>{name} · {value}</Text>
          </View>
        ))}
        {Object.entries(radius).map(([name, value]) => (
          <View key={name} style={styles.sampleRow}>
            <View style={[
              styles.radiusSample,
              { backgroundColor: palette.accentSubtle, borderRadius: value },
            ]} />
            <Text style={[typography.caption, textColor]}>{name} · {value}</Text>
          </View>
        ))}

        <Text style={[typography.sectionTitle, textColor]}>Кнопки</Text>
        <Button label="Почати" theme={theme} onPress={() => setLastPressed('Почати')} />
        <Button
          label="Продовжити"
          theme={theme}
          variant="secondary"
          onPress={() => setLastPressed('Продовжити')}
        />
        <Button
          label="Пропустити вступ"
          theme={theme}
          variant="text"
          onPress={() => setLastPressed('Пропустити вступ')}
        />
        <Button label="Недоступна дія" theme={theme} disabled />
        {lastPressed && <Text style={textColor}>Натиснуто «{lastPressed}»</Text>}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.screen,
    gap: spacing.md,
  },
  sampleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  swatch: {
    width: size.iconLarge,
    height: size.iconLarge,
    borderWidth: size.borderWidth,
    borderRadius: spacing.xs,
  },
  radiusSample: {
    width: size.minTouchTarget,
    height: size.minTouchTarget,
  },
});
