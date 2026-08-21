import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Play, Pause, CheckSquare, MessageSquare, Clock } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';

export const DiscussionTimerScreen: React.FC = () => {
  const {
    language,
    players,
    settings,
    firstSpeakerId,
    discussionTimeLeft,
    isTimerRunning,
    startGameRoles,
    setScreen,
    tickTimer,
    toggleTimerRunning,
  } = useGameStore();

  const hasTimer = settings.timerDuration !== 'none' && discussionTimeLeft < 99999;

  useEffect(() => {
    let interval: any = null;
    if (hasTimer && isTimerRunning && discussionTimeLeft > 0) {
      interval = setInterval(() => {
        tickTimer();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [hasTimer, isTimerRunning, discussionTimeLeft]);

  const firstSpeaker = players.find((p) => p.id === firstSpeakerId) || players[0];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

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
          onPress: () => startGameRoles(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header with Title, Restart (Left) and End Game (Right) */}
      <HeaderBar
        title={t(language, 'discussionTitle')}
        onRestart={handleRestartPress}
        onClose={handleEndGamePress}
      />

      <View style={styles.container}>
        <View style={styles.mainContent}>
          {/* Main Hero Card: Quem começa a falar */}
          <View style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <View style={styles.heroIconCircle}>
                <MessageSquare size={28} color={COLORS.textDark} strokeWidth={2.6} />
              </View>
              <Text style={styles.heroSubTitle}>
                {t(language, 'firstSpeakerTitle')}
              </Text>
            </View>

            {/* Big Highlighted Player Name */}
            <View style={styles.playerNameContainer}>
              <Text style={styles.speakerName} numberOfLines={2}>
                {firstSpeaker?.name}
              </Text>
            </View>
          </View>

          {/* Compact & Integrated Timer Bar (Only when timer is active) */}
          {hasTimer && (
            <View style={styles.timerBarCard}>
              <View style={styles.timerLeft}>
                <Clock size={22} color={COLORS.secondaryTeal} strokeWidth={2.8} />
                <Text style={styles.timerBarLabel}>{t(language, 'timeRemaining')}</Text>
              </View>

              <Text
                style={[
                  styles.timerBarValue,
                  discussionTimeLeft <= 30 && styles.timerBarValueWarning,
                ]}
              >
                {formatTime(discussionTimeLeft)}
              </Text>

              <TouchableOpacity
                onPress={toggleTimerRunning}
                style={[
                  styles.timerControlBtn,
                  isTimerRunning ? styles.timerControlBtnActive : styles.timerControlBtnPaused,
                ]}
                activeOpacity={0.75}
              >
                {isTimerRunning ? (
                  <Pause size={18} color={COLORS.textDark} strokeWidth={3} />
                ) : (
                  <Play size={18} color={COLORS.textDark} strokeWidth={3} fill={COLORS.textDark} />
                )}
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Action Button: Votar */}
        <View style={styles.bottomAction}>
          <BouncyButton
            title={t(language, 'startVotingBtn')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            icon={<CheckSquare size={24} color="#FFFFFF" strokeWidth={2.6} />}
            onPress={() => setScreen('VOTING')}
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
    paddingBottom: Platform.OS === 'android' ? 32 : 20,
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 3,
    marginBottom: 16,
  },
  heroHeader: {
    alignItems: 'center',
    marginBottom: 14,
  },
  heroIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  heroSubTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  playerNameContainer: {
    backgroundColor: COLORS.accentYellow,
    borderRadius: 18,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    paddingVertical: 14,
    paddingHorizontal: 22,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 4,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  speakerName: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  timerBarCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    paddingVertical: 12,
    paddingHorizontal: 16,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  timerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timerBarLabel: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.textDark,
    marginLeft: 8,
  },
  timerBarValue: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.textDark,
    letterSpacing: 0.5,
  },
  timerBarValueWarning: {
    color: COLORS.primaryRed,
  },
  timerControlBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerControlBtnActive: {
    backgroundColor: COLORS.secondaryTeal,
  },
  timerControlBtnPaused: {
    backgroundColor: COLORS.accentYellow,
  },
  bottomAction: {
    marginTop: 10,
  },
});
