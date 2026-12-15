import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, FeGaussianBlur, Filter, Line, LinearGradient, Mask, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

import OverviewIcon from './OverviewIcon';
import { colors, radius, size, spacing, typography } from '../../theme/tokens';

// The reference receipt has side notches and thirteen scallops.
const scallops = Array.from({ length: 13 }, () => 'c -4.5 0 -6.5 -6 -11.75 -6 s -7.25 6 -11.75 6').join(' ');
const receiptOutline = [
  'M 22 1 H 328 Q 349 1 349 22 V 82',
  'C 331 84 331 108 349 110 V 177 Q 349 199 328 199',
  'Q 324 199 322 198', scallops,
  'Q 1 199 1 177 V 110 C 19 108 19 84 1 82 V 22 Q 1 1 22 1 Z',
].join(' ');

const receiptHolePositions = Array.from({ length: 15 }, (_, index) => index);

export default function ReceiptCard({
  title,
  caption,
  amount,
  palette = colors.light,
  fontsLoaded,
  onTitlePress,
  titleHint,
  backdrop,
}) {
  const [artworkSize, setArtworkSize] = useState(null);
  const isSelectable = Boolean(onTitlePress);
  const styles = createStyles(palette, fontsLoaded, isSelectable);

  return (
    <View
      collapsable={false}
      style={styles.receipt}
      onLayout={({ nativeEvent: { layout: { width, height } } }) => {
        if (width > 0 && height > 0) setArtworkSize({ width, height });
      }}
    >
      {backdrop}
      {palette.summaryEnd ? (
        <View pointerEvents="none" style={artworkSize ? [
          styles.receiptArtwork,
          {
            left: -artworkSize.width * 0.075,
            top: -artworkSize.height * 0.12,
            width: artworkSize.width * 1.15,
            height: artworkSize.height * 1.29,
          },
        ] : styles.unmeasuredArtwork}>
          <Svg
            key={palette.summaryBackground}
            width="100%"
            height="100%"
            viewBox={artworkSize ? '-26.25 -24 402.5 258' : '0 0 350 200'}
            preserveAspectRatio="none"
          >
            <Defs>
              <Filter id="receiptShadow" x="-10%" y="-15%" width="120%" height="135%">
                <FeGaussianBlur stdDeviation={4.5} />
              </Filter>
              <Filter id="receiptContactShadow" x="-10%" y="-15%" width="120%" height="135%">
                <FeGaussianBlur stdDeviation={1.4} />
              </Filter>
              <LinearGradient id="receiptShadowColor" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor={palette.summaryShadow} stopOpacity={0.08} />
                <Stop offset="50%" stopColor={palette.summaryShadow} stopOpacity={0.25} />
                <Stop offset="83%" stopColor={palette.summaryShadow} stopOpacity={0.56} />
                <Stop offset="100%" stopColor={palette.summaryShadow} />
              </LinearGradient>
              <LinearGradient id="receiptFill" x1="0%" y1="100%" x2="100%" y2="0%">
                <Stop offset="0%" stopColor={palette.summaryBackground} />
                <Stop offset="100%" stopColor={palette.summaryEnd} />
              </LinearGradient>
              <LinearGradient id="receiptEdge" x1="0%" y1="0%" x2="0%" y2="100%">
                <Stop offset="0%" stopColor={palette.summaryEdge} stopOpacity={0.16} />
                <Stop offset="48%" stopColor={palette.summaryEdge} stopOpacity={0.75} />
                <Stop offset="100%" stopColor={palette.summaryEdge} />
              </LinearGradient>
              <RadialGradient id="receiptGlow" cx="20%" cy="100%" rx="110%" ry="75%">
                <Stop offset="0%" stopColor={palette.summaryGlow} stopOpacity={0.85} />
                <Stop offset="100%" stopColor={palette.summaryGlow} stopOpacity={0} />
              </RadialGradient>
              {palette.summaryGradientMiddle && (
                <>
                  {[
                    ['receiptTop', palette.summaryGradientTop],
                    ['receiptMiddle', palette.summaryGradientMiddle],
                    ['receiptBottom', palette.summaryGradientBottom],
                  ].map(([id, stops]) => (
                    <LinearGradient key={id} id={id} x1="0%" y1="0%" x2="100%" y2="0%">
                      <Stop offset="5%" stopColor={stops[0]} />
                      <Stop offset="50%" stopColor={stops[1]} />
                      <Stop offset="96%" stopColor={stops[2]} />
                    </LinearGradient>
                  ))}
                  <LinearGradient id="receiptTopFade" x1="0%" y1="0%" x2="0%" y2="100%">
                    <Stop offset="0%" stopColor="#FFFFFF" />
                    <Stop offset="53%" stopColor="#FFFFFF" stopOpacity={0} />
                  </LinearGradient>
                  <LinearGradient id="receiptBottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
                    <Stop offset="53%" stopColor="#FFFFFF" stopOpacity={0} />
                    <Stop offset="100%" stopColor="#FFFFFF" />
                  </LinearGradient>
                  <Mask id="receiptTopMask" x={0} y={0} width={350} height={200} maskUnits="userSpaceOnUse">
                    <Rect width={350} height={200} fill="url(#receiptTopFade)" />
                  </Mask>
                  <Mask id="receiptBottomMask" x={0} y={0} width={350} height={200} maskUnits="userSpaceOnUse">
                    <Rect width={350} height={200} fill="url(#receiptBottomFade)" />
                  </Mask>
                </>
              )}
            </Defs>
            <Path
              d={receiptOutline}
              fill="url(#receiptShadowColor)"
              opacity={0.55}
              transform="translate(0 5)"
              filter="url(#receiptShadow)"
            />
            <Path
              d={receiptOutline}
              fill="url(#receiptShadowColor)"
              opacity={0.56}
              transform="translate(0 2)"
              filter="url(#receiptContactShadow)"
            />
            <Path d={receiptOutline} fill={palette.summaryBackground} />
            {palette.summaryGradientMiddle ? (
              <>
                <Path d={receiptOutline} fill="url(#receiptMiddle)" />
                <Path d={receiptOutline} fill="url(#receiptTop)" mask="url(#receiptTopMask)" />
                <Path d={receiptOutline} fill="url(#receiptBottom)" mask="url(#receiptBottomMask)" />
              </>
            ) : (
              <>
                <Path d={receiptOutline} fill="url(#receiptFill)" />
                <Path d={receiptOutline} fill="url(#receiptGlow)" />
              </>
            )}
            <Path
              d={receiptOutline}
              fill="none"
              stroke="url(#receiptEdge)"
              strokeWidth={1}
              strokeLinejoin="round"
            />
            <Line
              x1={30}
              y1={96}
              x2={320}
              y2={96}
              stroke={palette.summaryLine ?? palette.accent}
              strokeWidth={1}
              strokeDasharray="4 3"
            />
          </Svg>
        </View>
      ) : (
        <>
          <View pointerEvents="none" style={styles.receiptEdge} />
          <View pointerEvents="none" style={styles.receiptFace} />
        </>
      )}
      {onTitlePress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityHint={titleHint}
          onPress={onTitlePress}
          style={styles.month}
        >
          <View style={styles.monthLabel}>
            {!palette.summaryEnd && <View pointerEvents="none" style={styles.monthChevronSlot} />}
            <Text style={styles.monthText}>
              {title}
            </Text>
            <View pointerEvents="none" style={styles.monthChevronSlot}>
              <OverviewIcon name="down" color={palette.summaryTitle ?? palette.text} size={palette.summaryEnd ? size.iconSmall : size.icon} />
            </View>
          </View>
        </Pressable>
      ) : (
        <Text style={styles.staticTitle}>{title}</Text>
      )}
      <Text style={styles.receiptCaption}>{caption}</Text>
      <View style={styles.perforation}>
        {!palette.summaryEnd && (
          <>
            <View pointerEvents="none" style={styles.perforationLine}>
              <Svg width="100%" height={2}>
                <Line
                  x1={0}
                  y1={1}
                  x2="100%"
                  y2={1}
                  stroke={palette.summaryLine ?? palette.accent}
                  strokeWidth={1}
                  strokeDasharray="5 4"
                />
              </Svg>
            </View>
            <View style={[styles.cutout, styles.leftCutout]} />
            <View style={[styles.cutout, styles.rightCutout]} />
          </>
        )}
      </View>
      <Text style={styles.amount}>
        {amount}
      </Text>
      {!palette.summaryEnd && (
        <View pointerEvents="none" style={styles.receiptHoles}>
          {receiptHolePositions.map((position) => (
            <View key={position} style={styles.receiptHole} />
          ))}
        </View>
      )}
    </View>
  );
}

function createStyles(palette, fontsLoaded, isSelectable) {
  const regular = fontsLoaded
    ? { fontFamily: 'NotoSans_400Regular', fontWeight: 'normal' }
    : { fontWeight: '400' };
  const bold = fontsLoaded
    ? { fontFamily: 'NotoSans_700Bold', fontWeight: 'normal' }
    : { fontWeight: '700' };

  return StyleSheet.create({
    receipt: {
      alignItems: 'center',
      paddingTop: palette.summaryEnd ? spacing.md : isSelectable ? spacing.xs : spacing.lg,
      paddingBottom: palette.summaryEnd ? 20 : spacing.lg,
      gap: isSelectable ? spacing.xs : spacing.sm,
    },
    receiptArtwork: { position: 'absolute' },
    unmeasuredArtwork: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.card,
      backgroundColor: palette.summaryBackground,
    },
    receiptEdge: {
      position: 'absolute',
      top: spacing.xs,
      left: 0,
      right: 0,
      bottom: -spacing.xs,
      borderRadius: radius.card,
      backgroundColor: palette.summaryEdge,
    },
    receiptFace: {
      ...StyleSheet.absoluteFill,
      borderRadius: radius.card,
      backgroundColor: palette.summaryBackground,
      overflow: 'hidden',
    },
    receiptCaption: {
      ...(palette.summaryEnd ? bold : regular),
      fontSize: palette.summaryEnd ? 17 : 14,
      lineHeight: palette.summaryEnd ? 22 : 20,
      color: palette.summaryCaption ?? palette.text,
      marginTop: isSelectable && !palette.summaryEnd ? -spacing.sm : 0,
      textAlign: isSelectable ? undefined : 'center',
    },
    perforation: {
      alignSelf: 'stretch',
      height: palette.summaryEnd ? spacing.lg : spacing.md,
      justifyContent: 'center',
    },
    perforationLine: {
      marginHorizontal: spacing.lg,
    },
    cutout: {
      position: 'absolute',
      top: 0,
      width: spacing.md,
      height: spacing.md,
      borderRadius: radius.pill,
      backgroundColor: palette.background,
    },
    leftCutout: { left: -spacing.md / 2 },
    rightCutout: { right: -spacing.md / 2 },
    amount: {
      ...typography.amount,
      ...bold,
      alignSelf: 'stretch',
      textAlign: 'center',
      fontSize: palette.summaryEnd ? 66 : 48,
      lineHeight: palette.summaryEnd ? 74 : 58,
      color: palette.summaryAmount,
    },
    receiptHoles: {
      position: 'absolute',
      bottom: -spacing.xs,
      left: spacing.md,
      right: spacing.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    receiptHole: {
      width: spacing.sm,
      height: spacing.sm,
      borderRadius: radius.pill,
      backgroundColor: palette.background,
    },
    month: {
      alignSelf: 'stretch',
      minHeight: size.minTouchTarget,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: size.minTouchTarget,
    },
    monthLabel: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: palette.summarySelector ? spacing.sm : spacing.xl + spacing.sm,
      maxWidth: '100%',
      backgroundColor: palette.summarySelector,
      paddingHorizontal: palette.summarySelector ? spacing.lg : 0,
      paddingVertical: palette.summarySelector ? 6 : 0,
      borderWidth: palette.summarySelector ? size.borderWidth : 0,
      borderColor: palette.summarySelectorBorder,
      borderRadius: radius.pill,
    },
    monthText: {
      ...typography.label,
      ...bold,
      fontSize: palette.summaryEnd ? 18 : 16,
      lineHeight: palette.summaryEnd ? 23 : 21,
      color: palette.summaryTitle ?? palette.text,
      flexShrink: 1,
      textAlign: 'center',
    },
    staticTitle: { ...bold, fontSize: 17, lineHeight: 23, color: palette.summaryTitle ?? palette.text },
    monthChevronSlot: { width: size.icon, flexShrink: 0 },
  });
}
