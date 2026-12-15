import { Animated, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { spacing } from '../../theme/tokens';

export default function BackgroundWaves({ palette, behindReceipt = false, style }) {
  const dark = 'backgroundLowerGlow' in palette;
  const waveColor = dark ? palette.backgroundLowerGlow : palette.backgroundGlow;
  return (
    <Animated.View pointerEvents="none" style={[behindReceipt ? styles.receipt : styles.screen, style]}>
      <Svg width="100%" height="100%" viewBox="0 0 390 235" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="receiptUpperWave" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={palette.backgroundGlow} stopOpacity={dark ? 0.9 : 0.34} />
            <Stop offset="48%" stopColor={palette.backgroundGlow} stopOpacity={dark ? 0.55 : 0.23} />
            <Stop offset="80%" stopColor={palette.backgroundGlow} stopOpacity={dark ? 0.14 : 0.06} />
            <Stop offset="100%" stopColor={palette.backgroundGlow} stopOpacity={0} />
          </LinearGradient>
          <LinearGradient id="receiptLowerWave" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={waveColor} stopOpacity={dark ? 0.75 : 0.33} />
            <Stop offset="68%" stopColor={waveColor} stopOpacity={dark ? 0.56 : 0.27} />
            <Stop offset="88%" stopColor={waveColor} stopOpacity={dark ? 0.19 : 0.10} />
            <Stop offset="100%" stopColor={waveColor} stopOpacity={0} />
          </LinearGradient>
        </Defs>
        {behindReceipt ? (
          <>
            <Path
              d="M 194 91 C 244 62 278 10 323 10 C 349 10 373 17 390 32 V 154 H 194 Z"
              fill="url(#receiptUpperWave)"
            />
            <Path
              d="M 0 190 C 34 144 84 111 142 98 C 175 88 211 91 245 106 V 216 H 0 Z"
              fill="url(#receiptLowerWave)"
            />
          </>
        ) : (
          <Path
            d="M 0 190 C 43 136 105 92 169 94 C 231 96 264 10 323 10 C 349 10 373 17 390 32 V 235 H 0 Z"
            fill="url(#receiptUpperWave)"
            opacity={0.8}
          />
        )}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { position: 'absolute', top: '13%', height: '30%', left: 0, right: 0 },
  receipt: {
    position: 'absolute',
    top: -spacing.lg - spacing.screen,
    bottom: 0,
    left: -spacing.screen,
    right: -spacing.screen,
  },
});
