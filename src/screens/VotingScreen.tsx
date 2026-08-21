import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, CheckCircle2 } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';

export const VotingScreen: React.FC = () => {
  const { language, players, votePlayer, startGameRoles, setScreen } = useGameStore();

  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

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

  const handleVoteSubmit = () => {
    if (selectedPlayerId) {
      votePlayer(selectedPlayerId);
    }
  };

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <HeaderBar
        title={t(language, 'votingTitle')}
        onRestart={handleRestartPress}
        onClose={handleEndGamePress}
      />

      <View style={styles.container}>
        {/* Instructions */}
        <Text style={styles.instructionText}>
          {t(language, 'votingSubtitle')}
        </Text>

        {/* Players Grid / List */}
        <ScrollView
          contentContainerStyle={styles.playersList}
          showsVerticalScrollIndicator={false}
        >
          {players.map((player) => {
            const isSelected = selectedPlayerId === player.id;
            return (
              <TouchableOpacity
                key={player.id}
                activeOpacity={0.85}
                onPress={() => setSelectedPlayerId(player.id)}
                style={[
                  styles.playerCard,
                  isSelected && styles.playerCardSelected,
                ]}
              >
                <View style={styles.avatarIconWrapper}>
                  <User
                    size={28}
                    color={COLORS.textDark}
                    strokeWidth={2.5}
                  />
                </View>

                <Text
                  style={[
                    styles.playerName,
                    isSelected && styles.playerNameSelected,
                  ]}
                >
                  {player.name}
                </Text>

                {isSelected ? (
                  <CheckCircle2
                    size={26}
                    color={COLORS.primaryRed}
                    strokeWidth={3}
                  />
                ) : (
                  <View style={styles.unselectedCircle} />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Vote / Eliminate Submit Action - ONLY shown when a player is selected */}
        <View style={styles.bottomAction}>
          {selectedPlayer && (
            <BouncyButton
              title={t(language, 'eliminateBtn', { name: selectedPlayer.name })}
              size="large"
              bgColor={COLORS.primaryRed}
              textColor="#FFFFFF"
              onPress={handleVoteSubmit}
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
  instructionText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textMuted,
    textAlign: 'center',
    marginBottom: 15,
  },
  playersList: {
    paddingBottom: 10,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginVertical: 6,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  playerCardSelected: {
    backgroundColor: COLORS.accentYellowLight,
    borderColor: COLORS.darkBorder,
  },
  avatarIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerName: {
    flex: 1,
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
    marginLeft: 14,
  },
  playerNameSelected: {
    color: COLORS.textDark,
  },
  unselectedCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2.5,
    borderColor: '#CCCCCC',
  },
  bottomAction: {
    minHeight: 64,
    justifyContent: 'center',
    marginTop: 10,
  },
});
