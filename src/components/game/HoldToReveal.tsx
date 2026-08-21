import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { COLORS } from '../../constants/colors';
import { t } from '../../i18n';
import { Language } from '../../types/game';

interface HoldToRevealProps {
  onRevealedStateChange: (isRevealed: boolean) => void;
  language: Language;
}

export const HoldToReveal: React.FC<HoldToRevealProps> = ({
  onRevealedStateChange,
  language,
}) => {
  const [isHolding, setIsHolding] = useState(false);

  const handlePressIn = () => {
    setIsHolding(true);
    onRevealedStateChange(true);
  };

  const handlePressOut = () => {
    setIsHolding(false);
    onRevealedStateChange(false);
  };

  const radius = 95;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;

  return (
    <View style={styles.container}>
      {/* Circular Progress Ring */}
      <View style={styles.ringWrapper}>
        <Svg width={220} height={220} viewBox="0 0 220 220">
          {/* Background Ring */}
          <Circle
            cx="110"
            cy="110"
            r={radius}
            stroke={COLORS.darkBorder}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Teal Progress Accent */}
          <Circle
            cx="110"
            cy="110"
            r={radius}
            stroke={COLORS.secondaryTeal}
            strokeWidth={strokeWidth - 2}
            strokeDasharray={`${circumference}`}
            strokeDashoffset={isHolding ? 0 : circumference * 0.45}
            strokeLinecap="round"
            fill="none"
            transform="rotate(-90 110 110)"
          />
        </Svg>

        {/* Hold Button in Center */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          style={[
            styles.innerCircle,
            {
              backgroundColor: isHolding ? '#D32F2F' : COLORS.primaryRed,
              transform: [{ scale: isHolding ? 0.95 : 1 }],
            },
          ]}
        >
          <Text style={styles.holdText}>
            {isHolding
              ? t(language, 'releaseToHideHint')
              : t(language, 'holdToRevealHint')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  ringWrapper: {
    width: 220,
    height: 220,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  innerCircle: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
  },
  holdText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    textAlign: 'center',
    lineHeight: 26,
  },
});
