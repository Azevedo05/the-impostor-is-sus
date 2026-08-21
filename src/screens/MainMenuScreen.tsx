import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
  ScrollView,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, Settings, Trophy } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';
import { AnimatedGameLogo } from '../components/common/AnimatedGameLogo';

// Module-level flag so intro only plays once per app session (on cold start)
let sessionIntroPlayed = false;

export const MainMenuScreen: React.FC = () => {
  const {
    language,
    setScreen,
    setScoreboardOpen,
  } = useGameStore();

  const [introFinished, setIntroFinished] = useState(sessionIntroPlayed);

  // Animated values for UI controls entrance
  const controlsOpacity = useRef(new Animated.Value(sessionIntroPlayed ? 1 : 0)).current;
  const controlsScale = useRef(new Animated.Value(sessionIntroPlayed ? 1 : 0.85)).current;
  const topBarY = useRef(new Animated.Value(sessionIntroPlayed ? 0 : -20)).current;
  const bottomBtnY = useRef(new Animated.Value(sessionIntroPlayed ? 0 : 25)).current;

  const handleLogoAnimationComplete = () => {
    if (!sessionIntroPlayed) {
      sessionIntroPlayed = true;
      setIntroFinished(true);

      // Delightful spring entrance for top bar and hero button
      Animated.parallel([
        Animated.timing(controlsOpacity, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.spring(controlsScale, {
          toValue: 1,
          friction: 5,
          tension: 65,
          useNativeDriver: true,
        }),
        Animated.spring(topBarY, {
          toValue: 0,
          friction: 5,
          tension: 60,
          useNativeDriver: true,
        }),
        Animated.spring(bottomBtnY, {
          toValue: 0,
          friction: 5,
          tension: 60,
          useNativeDriver: true,
        }),
      ]).start();
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Top Bar with How to Play (Left), Trophy/Scoreboard (Center-Right), Settings (Right) */}
        <Animated.View
          style={[
            styles.topBar,
            {
              opacity: controlsOpacity,
              transform: [{ translateY: topBarY }, { scale: controlsScale }],
            },
          ]}
          pointerEvents={introFinished ? 'auto' : 'none'}
        >
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setScreen('HOW_TO_PLAY')}
            style={styles.circleIconBtn}
            accessibilityLabel={t(language, 'howToPlay')}
          >
            <BookOpen size={24} color={COLORS.textDark} strokeWidth={2.6} />
          </TouchableOpacity>

          <View style={styles.topBarRightGroup}>
            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => setScoreboardOpen(true)}
              style={[styles.circleIconBtn, { backgroundColor: COLORS.accentYellow }]}
              accessibilityLabel={t(language, 'scoreboardTitle')}
            >
              <Trophy size={24} color={COLORS.textDark} strokeWidth={2.6} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => setScreen('SETTINGS')}
              style={styles.circleIconBtn}
              accessibilityLabel={t(language, 'settings')}
            >
              <Settings size={24} color={COLORS.textDark} strokeWidth={2.6} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Center Animated Comic Title Logo */}
        <View style={styles.logoWrapper}>
          <AnimatedGameLogo
            playIntro={!introFinished}
            onAnimationComplete={handleLogoAnimationComplete}
          />
        </View>

        {/* Hero Play Button */}
        <Animated.View
          style={[
            styles.buttonGroup,
            {
              opacity: controlsOpacity,
              transform: [{ translateY: bottomBtnY }, { scale: controlsScale }],
            },
          ]}
          pointerEvents={introFinished ? 'auto' : 'none'}
        >
          <BouncyButton
            title={t(language, 'play')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            onPress={() => setScreen('GAME_SETUP')}
          />
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 22,
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'android' ? 24 : 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
    minHeight: 46,
  },
  topBarRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  circleIconBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 'auto',
    paddingVertical: 10,
  },
  buttonGroup: {
    width: '100%',
    paddingBottom: 10,
    minHeight: 64,
  },
});
