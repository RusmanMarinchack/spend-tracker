import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, size, spacing, typography } from '../../theme/tokens';

export default function Button({
  label,
  onPress,
  variant = 'primary',
  theme = 'light',
  disabled = false,
  labelStyle,
  style,
}) {
  const palette = colors[theme];
  const variants = {
    primary: {
      backgroundColor: palette.accent,
      borderColor: palette.accent,
      textColor: palette.onAccent,
    },
    secondary: {
      backgroundColor: palette.surface,
      borderColor: palette.border,
      textColor: palette.accent,
    },
    text: {
      backgroundColor: 'transparent',
      borderColor: 'transparent',
      textColor: palette.accent,
    },
  };
  const { backgroundColor, borderColor, textColor } = variants[variant];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor, borderColor },
        disabled && variant !== 'text' && {
          backgroundColor: palette.disabledBackground,
          borderColor: palette.disabledBackground,
        },
        style,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, { color: disabled ? palette.disabledText : textColor }, labelStyle]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: size.minTouchTarget,
    minWidth: size.minTouchTarget,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.button,
    borderWidth: size.borderWidth,
  },
  pressed: {
    opacity: 0.8,
  },
  label: {
    ...typography.label,
    textAlign: 'center',
  },
});
