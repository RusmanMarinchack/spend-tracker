import { StyleSheet, View } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import BackgroundWaves from './BackgroundWaves';

export default function ScreenBackground({ palette, showWaves = true, wavesStyle }) {
  const lowerGlow = 'backgroundLowerGlow' in palette ? palette.backgroundLowerGlow : null;

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="screenBackground" x1="0%" y1="0%" x2={lowerGlow ? "78%" : "0%"} y2="100%">
            <Stop offset="0%" stopColor={palette.background} />
            <Stop offset="48%" stopColor={lowerGlow ? palette.backgroundBottom : palette.background} />
            <Stop offset="100%" stopColor={palette.backgroundBottom} />
          </LinearGradient>
        </Defs>
        <Rect width="390" height="844" fill="url(#screenBackground)" />
      </Svg>
      {showWaves && <BackgroundWaves palette={palette} style={wavesStyle} />}
    </View>
  );
}
