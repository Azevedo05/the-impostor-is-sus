import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
} from 'react-native';
import { COLORS } from '../constants/colors';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  // Word animation values
  const theAnim = useRef(new Animated.Value(0)).current;
  const theY = useRef(new Animated.Value(-35)).current;

  const imposterScale = useRef(new Animated.Value(0)).current;
  const imposterRotate = useRef(new Animated.Value(0)).current;

  const isAnim = useRef(new Animated.Value(0)).current;
  const isX = useRef(new Animated.Value(-30)).current;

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
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(containerScale, {
          toValue: 1.05,
          duration: 300,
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
    outputRange: ['-6deg', '0deg'],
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
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Pure Animated Comic Logo Assembly */}
      <View style={styles.centerStage}>
        {/* 1. "The" */}
        <Animated.View
          style={[
            styles.wordWrapper,
            {
              opacity: theAnim,
              transform: [{ translateY: theY }],
            },
          ]}
        >
          <Text style={styles.comicShadowThe}>The</Text>
          <Text style={styles.comicTextThe}>The</Text>
        </Animated.View>

        {/* 2. "Imposter" */}
        <Animated.View
          style={[
            styles.wordWrapper,
            {
              transform: [
                { scale: imposterScale },
                { rotate: imposterRotation },
              ],
            },
          ]}
        >
          <Text style={styles.comicShadowImposter}>Imposter</Text>
          <Text style={styles.comicTextImposter}>Imposter</Text>
        </Animated.View>

        {/* 3. "is" */}
        <Animated.View
          style={[
            styles.wordWrapper,
            {
              opacity: isAnim,
              transform: [{ translateX: isX }],
            },
          ]}
        >
          <Text style={styles.comicShadowIs}>is</Text>
          <Text style={styles.comicTextIs}>is</Text>
        </Animated.View>

        {/* 4. "SUS" */}
        <Animated.View
          style={[
            styles.wordWrapper,
            {
              transform: [{ scale: susScale }],
            },
          ]}
        >
          <Text style={styles.comicShadowSus}>Sus</Text>
          <Text style={styles.comicTextSus}>Sus</Text>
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
  centerStage: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  wordWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 1,
  },
  // "The"
  comicShadowThe: {
    position: 'absolute',
    top: 3,
    left: 3,
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.darkBorder,
    letterSpacing: 0.5,
  },
  comicTextThe: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.accentYellow,
    letterSpacing: 0.5,
  },
  // "Imposter"
  comicShadowImposter: {
    position: 'absolute',
    top: 4,
    left: 4,
    fontSize: 68,
    fontWeight: '900',
    color: COLORS.darkBorder,
    letterSpacing: -0.5,
  },
  comicTextImposter: {
    fontSize: 68,
    fontWeight: '900',
    color: COLORS.accentYellow,
    letterSpacing: -0.5,
  },
  // "is"
  comicShadowIs: {
    position: 'absolute',
    top: 2.5,
    left: 2.5,
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.darkBorder,
    letterSpacing: 0.5,
  },
  comicTextIs: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.accentYellow,
    letterSpacing: 0.5,
  },
  // "Sus"
  comicShadowSus: {
    position: 'absolute',
    top: 5,
    left: 5,
    fontSize: 94,
    fontWeight: '900',
    color: COLORS.darkBorder,
    letterSpacing: -1,
  },
  comicTextSus: {
    fontSize: 94,
    fontWeight: '900',
    color: COLORS.accentYellow,
    letterSpacing: -1,
  },
});
