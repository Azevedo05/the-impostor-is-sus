import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RotateCcw, Home, SlidersHorizontal, ArrowRight, Trophy, AlertTriangle } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';

export const ResultsScreen: React.FC = () => {
  const {
    language,
    players,
    winner,
    roundOutcome,
    currentRound,
    eliminatedPlayerId,
    selectedWordItem,
    startNextRound,
    restartGame,
    setScreen,
    setScoreboardOpen,
  } = useGameStore();

  const isImposterCaught = winner === 'CIVILIANS';
  const correctWord =
    language === 'pt-PT'
      ? selectedWordItem?.pt.word
      : selectedWordItem?.en.word;

  // Filter imposters
  const imposters = players.filter(
    (p) => p.role === 'IMPOSTER' || p.role === 'UNDERCOVER'
  );

  const remainingImposters = players.filter(
    (p) => !p.isEliminated && (p.role === 'IMPOSTER' || p.role === 'UNDERCOVER')
  );

  const eliminatedPlayer = players.find((p) => p.id === eliminatedPlayerId);

  // If next round is needed:
  if (roundOutcome === 'NEXT_ROUND') {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Top Banner for Round Over */}
          <View style={[styles.bannerCard, { backgroundColor: COLORS.secondaryTeal }]}>
            <Text style={[styles.bannerTitle, { color: COLORS.textDark }]}>
              {t(language, 'roundLabel')} {currentRound}
            </Text>
          </View>

          {/* Center Card: Eliminated player info and remaining imposters */}
          <View style={styles.centerContent}>
            <View style={styles.secretWordCard}>
              <Text style={styles.secretWordLabel}>Eliminação da Ronda</Text>
              <Text style={styles.eliminatedNameBig}>
                {eliminatedPlayer?.name}
              </Text>
              <Text style={styles.eliminatedTagText}>
                foi eliminado!
              </Text>
            </View>

            <View style={styles.imposterRevealCard}>
              <AlertTriangle size={38} color={COLORS.primaryRed} strokeWidth={2.6} />
              <Text style={styles.remainingImpostersText}>
                {remainingImposters.length === 1
                  ? t(language, 'impostersRemaining')
                  : t(language, 'impostersRemainingPlural', { count: remainingImposters.length })}
              </Text>
            </View>
          </View>

          {/* Actions: Start Next Round */}
          <View style={styles.fixedActionsContainer}>
            <BouncyButton
              title={`${t(language, 'nextRoundBtn')} (${t(language, 'roundLabel')} ${currentRound + 1})`}
              size="large"
              bgColor={COLORS.accentYellow}
              textColor={COLORS.textDark}
              icon={<ArrowRight size={22} color={COLORS.textDark} strokeWidth={3} />}
              onPress={startNextRound}
            />

            <BouncyButton
              title={t(language, 'backToMenu')}
              size="normal"
              bgColor="#FFFFFF"
              textColor={COLORS.textDark}
              icon={<Home size={22} color={COLORS.textDark} strokeWidth={2.8} />}
              onPress={() => setScreen('MAIN_MENU')}
              style={{ marginTop: 8 }}
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top: Victory Hero Banner */}
        <View
          style={[
            styles.bannerCard,
            {
              backgroundColor: isImposterCaught
                ? COLORS.accentYellow
                : COLORS.primaryRed,
            },
          ]}
        >
          <Text
            style={[
              styles.bannerTitle,
              { color: isImposterCaught ? COLORS.textDark : '#FFFFFF' },
            ]}
          >
            {isImposterCaught
              ? t(language, 'victoryTitle')
              : t(language, 'imposterVictoryTitle')}
          </Text>
        </View>

        {/* Center: Secret Word & Imposter Revelation */}
        <View style={styles.centerContent}>
          {/* Secret Word Reveal Box */}
          <View style={styles.secretWordCard}>
            <Text style={styles.secretWordLabel}>
              {t(language, 'theWordWas')}
            </Text>
            <Text style={styles.secretWord}>{correctWord}</Text>
          </View>

          {/* Imposter Reveal Section - Clean & Focused */}
          <View style={styles.imposterRevealCard}>
            <Text style={styles.imposterRevealLabel}>
              {imposters.length > 1
                ? t(language, 'theImpostersWere')
                : t(language, 'theImposterWas')}
            </Text>

            <View style={styles.imposterListContainer}>
              {imposters.map((imposter) => (
                <View key={imposter.id} style={styles.imposterRow}>
                  <Text style={styles.imposterName}>{imposter.name}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Bottom: Fixed Action Buttons (Vertical Stack) */}
        <View style={styles.fixedActionsContainer}>
          <BouncyButton
            title={t(language, 'playAgainSameSettings')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            icon={<RotateCcw size={22} color="#FFFFFF" strokeWidth={3} />}
            onPress={() => restartGame(true)}
          />

          <BouncyButton
            title={t(language, 'scoreboardTitle')}
            size="normal"
            bgColor={COLORS.accentYellow}
            textColor={COLORS.textDark}
            icon={<Trophy size={22} color={COLORS.textDark} strokeWidth={2.6} />}
            onPress={() => setScoreboardOpen(true)}
            style={{ marginTop: 6 }}
          />

          <BouncyButton
            title={t(language, 'backToMenu')}
            size="normal"
            bgColor={COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<Home size={22} color={COLORS.textDark} strokeWidth={2.6} />}
            onPress={() => setScreen('MAIN_MENU')}
            style={{ marginTop: 6 }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  bannerCard: {
    borderRadius: 28,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    minHeight: 90,
    paddingHorizontal: 20,
    marginTop: 4,
  },
  bannerTitle: {
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    marginVertical: 10,
  },
  secretWordCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  secretWordLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
    textAlign: 'center',
  },
  eliminatedNameBig: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginTop: 2,
    letterSpacing: -0.5,
  },
  eliminatedTagText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primaryRed,
    textAlign: 'center',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  secretWord: {
    fontSize: 34,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  imposterRevealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
  },
  remainingImpostersText: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  imposterRevealLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  imposterListContainer: {
    width: '100%',
    marginTop: 2,
  },
  imposterRow: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF8F8',
    borderRadius: 16,
    borderWidth: 2.2,
    borderColor: COLORS.primaryRed,
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginVertical: 3,
    width: '100%',
  },
  imposterName: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
  },
  fixedActionsContainer: {
    paddingBottom: Platform.OS === 'android' ? 24 : 12,
  },
});
