import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Animated,
} from 'react-native';
import Svg, { Text as SvgText } from 'react-native-svg';
import { COLORS } from '../constants/colors';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  // Word animation values
  const theAnim = useRef(new Animated.Value(0)).current;
  const theY = useRef(new Animated.Value(-40)).current;

  const imposterScale = useRef(new Animated.Value(0)).current;
  const imposterRotate = useRef(new Animated.Value(0)).current;

  const isAnim = useRef(new Animated.Value(0)).current;
  const isX = useRef(new Animated.Value(-35)).current;

  const susScale = useRef(new Animated.Value(0)).current;

  // Overall container exit
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const containerScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // 1. "The" drops in from top
    Animated.parallel([
      Animated.timing(theAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.spring(theY, {
        toValue: 0,
        friction: 5,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. "Imposter" Stamps in with Rotation (at 220ms)
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(imposterScale, {
          toValue: 1,
          friction: 4,
          tension: 50,
          useNativeDriver: true,
        }),
        Animated.spring(imposterRotate, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
      ]).start();
    }, 220);

    // 3. "is" slides in from left (at 450ms)
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(isAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.spring(isX, {
          toValue: 0,
          friction: 6,
          useNativeDriver: true,
        }),
      ]).start();
    }, 450);

    // 4. "SUS" Slams down with Big Comic Impact (at 650ms)
    setTimeout(() => {
      Animated.spring(susScale, {
        toValue: 1,
        friction: 3.5,
        tension: 70,
        useNativeDriver: true,
      }).start();
    }, 650);

    // 5. Smooth cinematic exit transition (at 1800ms)
    const exitTimer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(containerOpacity, {
          toValue: 0,
          duration: 280,
          useNativeDriver: true,
        }),
        Animated.timing(containerScale, {
          toValue: 1.04,
          duration: 280,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onFinish();
      });
    }, 1800);

    return () => clearTimeout(exitTimer);
  }, []);

  const imposterRotation = imposterRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['-8deg', '0deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: containerOpacity,
          transform: [{ scale: containerScale }],
        },
      ]}
    >
      {/* 330x260 Exact Vector Comic Logo Assembly Matching GameLogo.tsx */}
      <View style={styles.logoStage}>
        {/* 1. "The" (baseline y=42) */}
        <Animated.View
          style={[
            styles.wordLayer,
            styles.wordThe,
            {
              opacity: theAnim,
              transform: [{ translateY: theY }],
            },
          ]}
        >
          <Svg width={330} height={55} viewBox="0 0 330 55">
            {/* 3D Deep base */}
            <SvgText
              x="165"
              y="42"
              textAnchor="middle"
              fontSize="38"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="5"
              strokeLinejoin="round"
            >
              The
            </SvgText>
            {/* 3D Mid base */}
            <SvgText
              x="165"
              y="40"
              textAnchor="middle"
              fontSize="38"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="4"
              strokeLinejoin="round"
            >
              The
            </SvgText>
            {/* Front Outline */}
            <SvgText
              x="165"
              y="38"
              textAnchor="middle"
              fontSize="38"
              fontWeight="900"
              fill="none"
              stroke={COLORS.darkBorder}
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              The
            </SvgText>
            {/* Core Yellow */}
            <SvgText
              x="165"
              y="38"
              textAnchor="middle"
              fontSize="38"
              fontWeight="900"
              fill={COLORS.accentYellow}
            >
              The
            </SvgText>
          </Svg>
        </Animated.View>

        {/* 2. "Imposter" (baseline y=105) */}
        <Animated.View
          style={[
            styles.wordLayer,
            styles.wordImposter,
            {
              transform: [
                { scale: imposterScale },
                { rotate: imposterRotation },
              ],
            },
          ]}
        >
          <Svg width={330} height={75} viewBox="0 0 330 75">
            {/* 3D Deep base */}
            <SvgText
              x="165"
              y="65"
              textAnchor="middle"
              fontSize="62"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="6"
              strokeLinejoin="round"
            >
              Imposter
            </SvgText>
            {/* 3D Mid base */}
            <SvgText
              x="165"
              y="63"
              textAnchor="middle"
              fontSize="62"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="5"
              strokeLinejoin="round"
            >
              Imposter
            </SvgText>
            {/* Front Outline */}
            <SvgText
              x="165"
              y="61"
              textAnchor="middle"
              fontSize="62"
              fontWeight="900"
              fill="none"
              stroke={COLORS.darkBorder}
              strokeWidth="4.5"
              strokeLinejoin="round"
            >
              Imposter
            </SvgText>
            {/* Core Yellow */}
            <SvgText
              x="165"
              y="61"
              textAnchor="middle"
              fontSize="62"
              fontWeight="900"
              fill={COLORS.accentYellow}
            >
              Imposter
            </SvgText>
          </Svg>
        </Animated.View>

        {/* 3. "is" (baseline y=150) */}
        <Animated.View
          style={[
            styles.wordLayer,
            styles.wordIs,
            {
              opacity: isAnim,
              transform: [{ translateX: isX }],
            },
          ]}
        >
          <Svg width={330} height={50} viewBox="0 0 330 50">
            {/* 3D Deep base */}
            <SvgText
              x="165"
              y="35"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="5"
              strokeLinejoin="round"
            >
              is
            </SvgText>
            {/* 3D Mid base */}
            <SvgText
              x="165"
              y="33"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="4"
              strokeLinejoin="round"
            >
              is
            </SvgText>
            {/* Front Outline */}
            <SvgText
              x="165"
              y="31"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill="none"
              stroke={COLORS.darkBorder}
              strokeWidth="3.5"
              strokeLinejoin="round"
            >
              is
            </SvgText>
            {/* Core Yellow */}
            <SvgText
              x="165"
              y="31"
              textAnchor="middle"
              fontSize="34"
              fontWeight="900"
              fill={COLORS.accentYellow}
            >
              is
            </SvgText>
          </Svg>
        </Animated.View>

        {/* 4. "SUS" (baseline y=236) */}
        <Animated.View
          style={[
            styles.wordLayer,
            styles.wordSus,
            {
              transform: [{ scale: susScale }],
            },
          ]}
        >
          <Svg width={330} height={105} viewBox="0 0 330 105">
            {/* 3D Deep base */}
            <SvgText
              x="165"
              y="90"
              textAnchor="middle"
              fontSize="88"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="7"
              strokeLinejoin="round"
            >
              Sus
            </SvgText>
            {/* 3D Mid base */}
            <SvgText
              x="165"
              y="88"
              textAnchor="middle"
              fontSize="88"
              fontWeight="900"
              fill={COLORS.darkBorder}
              stroke={COLORS.darkBorder}
              strokeWidth="6"
              strokeLinejoin="round"
            >
              Sus
            </SvgText>
            {/* Front Outline */}
            <SvgText
              x="165"
              y="86"
              textAnchor="middle"
              fontSize="88"
              fontWeight="900"
              fill="none"
              stroke={COLORS.darkBorder}
              strokeWidth="5"
              strokeLinejoin="round"
            >
              Sus
            </SvgText>
            {/* Core Yellow */}
            <SvgText
              x="165"
              y="86"
              textAnchor="middle"
              fontSize="88"
              fontWeight="900"
              fill={COLORS.accentYellow}
            >
              Sus
            </SvgText>
          </Svg>
        </Animated.View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoStage: {
    width: 330,
    height: 260,
    position: 'relative',
  },
  wordLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    width: 330,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordThe: {
    top: 0,
    height: 55,
  },
  wordImposter: {
    top: 44,
    height: 75,
  },
  wordIs: {
    top: 119,
    height: 50,
  },
  wordSus: {
    top: 150,
    height: 105,
  },
});
