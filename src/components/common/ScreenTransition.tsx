import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn, Easing } from 'react-native-reanimated';
import { COLORS } from '../../constants/colors';

interface ScreenTransitionProps {
  screenKey: string;
  children: React.ReactNode;
}

/**
 * Universal Default Screen Transition
 *
 * Runs a unified, smooth native FadeIn with quadratic ease-out on the UI thread
 * across all screen transitions with zero lag and hardware alpha compositing on Android.
 */
export const ScreenTransition: React.FC<ScreenTransitionProps> = ({
  screenKey,
  children,
}) => {
  return (
    <View style={styles.container}>
      <Animated.View
        key={screenKey}
        entering={FadeIn.duration(130).easing(Easing.out(Easing.quad))}
        style={styles.screen}
        needsOffscreenAlphaCompositing={true}
        renderToHardwareTextureAndroid={true}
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
