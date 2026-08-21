import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RotateCcw, Home, SlidersHorizontal } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';

export const ResultsScreen: React.FC = () => {
  const {
    language,
    players,
    winner,
    selectedWordItem,
    restartGame,
    setScreen,
  } = useGameStore();

  const isImposterCaught = winner === 'CIVILIANS';
  const correctWord =
    language === 'pt-PT'
      ? selectedWordItem?.pt.word
      : selectedWordItem?.en.word;

  // Filter only the imposters
  const imposters = players.filter(
    (p) => p.role === 'IMPOSTER' || p.role === 'UNDERCOVER'
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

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

        {/* Bottom: Fixed Action Buttons */}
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
            title={t(language, 'changeSettingsBtn')}
            size="normal"
            bgColor={COLORS.accentYellow}
            textColor={COLORS.textDark}
            icon={<SlidersHorizontal size={22} color={COLORS.textDark} strokeWidth={2.8} />}
            onPress={() => setScreen('GAME_SETUP')}
            style={{ marginTop: 8 }}
          />

          <BouncyButton
            title={t(language, 'backToMenu')}
            size="normal"
            bgColor={COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<Home size={22} color={COLORS.textDark} strokeWidth={2.8} />}
            onPress={() => setScreen('MAIN_MENU')}
            style={{ marginTop: 8 }}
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 6 : 4,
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
    paddingVertical: 32,
    minHeight: 110,
    paddingHorizontal: 20,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 6,
    marginTop: 6,
  },
  bannerTitle: {
    fontSize: 32,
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
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 16,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  secretWordLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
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
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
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
    paddingVertical: 12,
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
