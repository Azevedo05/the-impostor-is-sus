import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated, Easing } from 'react-native';
import { COLORS } from '../../constants/colors';

interface ScreenTransitionProps {
  screenKey: string;
  children: React.ReactNode;
}

/**
 * Universal Default Screen Transition
 *
 * Uses React Native's core Animated with useNativeDriver: true.
 * This guarantees the native view starts at opacity: 0 on Frame 0 before paint,
 * permanently eliminating the Reanimated entering-animation 1-frame flash on Android.
 */
export const ScreenTransition: React.FC<ScreenTransitionProps> = ({
  screenKey,
  children,
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 140,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [screenKey]);

  return (
    <View style={styles.container}>
      <Animated.View
        key={screenKey}
        style={[styles.screen, { opacity: fadeAnim }]}
        needsOffscreenAlphaCompositing={true}
      >
        {children}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  screen: {
    flex: 1,
  },
});
