import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  Animated,
  TouchableWithoutFeedback,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  EyeOff,
  ArrowRight,
  MessageSquare,
  Pointer,
} from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';

const REVEAL_COLORS = [
  '#FFD54F', // Warm Yellow
  '#4DD0E1', // Teal
  '#FFA726', // Orange
  '#81C784', // Soft Mint Green
  '#BA68C8', // Soft Purple
  '#FF8A65', // Coral
];

export const PassAndPlayScreen: React.FC = () => {
  const {
    language,
    players,
    currentRevealIndex,
    nextRevealPlayer,
    startGameRoles,
    setScreen,
  } = useGameStore();

  const [isHolding, setIsHolding] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const revealAnim = useRef(new Animated.Value(0)).current;
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentPlayer = players[currentRevealIndex] || players[0];
  const isLastPlayer = currentRevealIndex === players.length - 1;
  const playerColor = REVEAL_COLORS[currentRevealIndex % REVEAL_COLORS.length];

  const handleEndGamePress = () => {
    Alert.alert(
      t(language, 'confirmEndGameTitle'),
      t(language, 'confirmEndGameMsg'),
      [
        { text: t(language, 'cancel'), style: 'cancel' },
        {
          text: t(language, 'confirmEndBtn'),
          style: 'destructive',
          onPress: () => setScreen('MAIN_MENU'),
        },
      ]
    );
  };

  const handleRestartPress = () => {
    Alert.alert(
      t(language, 'confirmRestartGameTitle'),
      t(language, 'confirmRestartGameMsg'),
      [
        { text: t(language, 'cancel'), style: 'cancel' },
        {
          text: t(language, 'confirmRestartBtn'),
          style: 'destructive',
          onPress: () => {
            if (holdTimerRef.current) {
              clearTimeout(holdTimerRef.current);
              holdTimerRef.current = null;
            }
            setIsHolding(false);
            setHasRevealed(false);
            startGameRoles();
          },
        },
      ]
    );
  };

  const handlePressIn = () => {
    // Immediate tactile physical compression
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      bounciness: 6,
    }).start();

    // Fast threshold (110ms) to ensure snappy response while preventing quick-tap glitches
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      setIsHolding(true);
      setHasRevealed(true);
      Animated.timing(revealAnim, {
        toValue: 1,
        duration: 70,
        useNativeDriver: true,
      }).start();
    }, 110);
  };

  const handlePressOut = () => {
    // If released before threshold, cancel timer
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    setIsHolding(false);
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 8,
      }),
      Animated.timing(revealAnim, {
        toValue: 0,
        duration: 70,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleNext = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setIsHolding(false);
    setHasRevealed(false);
    nextRevealPlayer();
  };

  const renderSecretContent = () => {
    if (!currentPlayer) return null;

    if (currentPlayer.role === 'IMPOSTER') {
      return (
        <View style={styles.revealedCardInner}>
          <Text style={styles.imposterRoleText}>{t(language, 'youAreImposter')}</Text>
          {currentPlayer.clue ? (
            <View style={styles.clueGroup}>
              <Text style={styles.secretWordLabelText}>{t(language, 'clueHintTitle')}</Text>
              <Text style={styles.revealedWordText}>{currentPlayer.clue}</Text>
            </View>
          ) : (
            <Text style={styles.imposterSubText}>{t(language, 'imposterDesc')}</Text>
          )}
        </View>
      );
    }

    if (currentPlayer.role === 'UNDERCOVER') {
      return (
        <View style={styles.revealedCardInner}>
          <Text style={styles.imposterRoleText}>{t(language, 'youAreUndercover')}</Text>
          <View style={styles.clueGroup}>
            <Text style={styles.secretWordLabelText}>{t(language, 'secretWordTitle')}</Text>
            <Text style={styles.revealedWordText}>{currentPlayer.secretWord}</Text>
          </View>
        </View>
      );
    }

    // Civilian - Simply show "Palavra Secreta" and the word close together
    return (
      <View style={styles.revealedCardInner}>
        <View style={styles.clueGroup}>
          <Text style={styles.secretWordLabelText}>{t(language, 'secretWordTitle')}</Text>
          <Text style={styles.revealedWordText}>{currentPlayer.secretWord}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header with Restart (Left) and End Game (Right) with native Alert confirmation */}
      <HeaderBar
        onRestart={handleRestartPress}
        onClose={handleEndGamePress}
      />

      <View style={styles.container}>
        {/* Simple & Clean Player Name Card */}
        <View style={styles.playerCard}>
          <Text style={styles.playerNameText}>{currentPlayer?.name}</Text>
        </View>

        {/* Interactive Secret Reveal Card */}
        <TouchableWithoutFeedback
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
        >
          <Animated.View
            style={[
              styles.secretCardContainer,
              { backgroundColor: playerColor, transform: [{ scale: scaleAnim }] },
            ]}
          >
            {isHolding ? (
              <View style={styles.revealedWrapper}>
                {renderSecretContent()}
                <View style={styles.releaseHintRow}>
                  <EyeOff size={16} color={COLORS.textDark} strokeWidth={2.5} />
                  <Text style={styles.releaseHintText}>
                    {t(language, 'releaseToHideHint')}
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.coveredWrapper}>
                <View style={styles.coveredIconCircle}>
                  <Pointer size={44} color={COLORS.textDark} strokeWidth={2.4} />
                </View>
                <Text style={styles.holdToRevealTitle}>
                  {t(language, 'holdToRevealHint')}
                </Text>
              </View>
            )}
          </Animated.View>
        </TouchableWithoutFeedback>

        {/* Bottom Action: "Passar" / "Começar" - ONLY shows once player has revealed */}
        <View style={styles.bottomAction}>
          {hasRevealed && (
            <BouncyButton
              title={
                isLastPlayer
                  ? t(language, 'startDiscussionBtn')
                  : t(language, 'passBtn')
              }
              size="large"
              bgColor={isLastPlayer ? COLORS.primaryRed : COLORS.secondaryTeal}
              textColor={isLastPlayer ? '#FFFFFF' : COLORS.textDark}
              icon={
                isLastPlayer ? (
                  <MessageSquare size={22} color="#FFFFFF" strokeWidth={2.8} />
                ) : (
                  <ArrowRight size={22} color={COLORS.textDark} strokeWidth={3} />
                )
              }
              onPress={handleNext}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 6 : 4,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'android' ? 30 : 20,
  },
  playerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    paddingVertical: 18,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 3,
    marginVertical: 4,
  },
  playerNameText: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  secretCardContainer: {
    flex: 1,
    marginVertical: 14,
    borderRadius: 26,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 4,
  },
  coveredWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coveredIconCircle: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: '#FFFFFF',
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 1,
    elevation: 3,
  },
  holdToRevealTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 26,
  },
  revealedWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  revealedCardInner: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  imposterRoleText: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 16,
  },
  clueGroup: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  secretWordLabelText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textDark,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    opacity: 0.75,
    marginBottom: 4,
  },
  revealedWordText: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  imposterSubText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textDark,
    textAlign: 'center',
    paddingHorizontal: 16,
    lineHeight: 20,
    opacity: 0.8,
  },
  releaseHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 14,
    marginTop: 10,
  },
  releaseHintText: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textDark,
    marginLeft: 6,
  },
  bottomAction: {
    minHeight: 64,
    justifyContent: 'center',
  },
});
