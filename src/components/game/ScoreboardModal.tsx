import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Trophy, X, Trash2, Award, User } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { useGameStore } from '../../store/useGameStore';
import { t } from '../../i18n';
import { BouncyButton } from '../common/BouncyButton';

export const ScoreboardModal: React.FC = () => {
  const {
    isScoreboardOpen,
    setScoreboardOpen,
    language,
    playerScores,
    totalGamesPlayed,
    resetScoreboard,
  } = useGameStore();

  const handleResetPress = () => {
    Alert.alert(
      t(language, 'resetScoreboardBtn'),
      t(language, 'confirmResetScoreboard'),
      [
        { text: t(language, 'cancel'), style: 'cancel' },
        {
          text: t(language, 'resetScoreboardBtn'),
          style: 'destructive',
          onPress: () => resetScoreboard(),
        },
      ]
    );
  };

  const scoresList = Object.values(playerScores).sort((a, b) => {
    if (b.totalWins !== a.totalWins) {
      return b.totalWins - a.totalWins;
    }
    return b.imposterWins - a.imposterWins;
  });

  return (
    <Modal
      visible={isScoreboardOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setScoreboardOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.headerTitleGroup}>
              <View style={styles.trophyCircle}>
                <Trophy size={24} color={COLORS.textDark} strokeWidth={2.8} />
              </View>
              <View>
                <Text style={styles.modalTitle}>{t(language, 'scoreboardTitle')}</Text>
                <Text style={styles.modalSubtitle}>
                  {t(language, 'totalGamesPlayed')}: {totalGamesPlayed}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setScoreboardOpen(false)}
              style={styles.closeBtn}
            >
              <X size={22} color={COLORS.textDark} strokeWidth={3} />
            </TouchableOpacity>
          </View>

          {/* Player Leaderboard List */}
          <ScrollView
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {scoresList.length === 0 ? (
              <View style={styles.emptyStateContainer}>
                <Award size={48} color="#D0CEC4" strokeWidth={2} />
                <Text style={styles.emptyStateText}>
                  {t(language, 'noScoresYet')}
                </Text>
              </View>
            ) : (
              scoresList.map((player, index) => {
                const rank = index + 1;
                const isTop3 = rank <= 3;
                const rankBadgeColor =
                  rank === 1
                    ? COLORS.accentYellow
                    : rank === 2
                    ? '#E0E0E0'
                    : rank === 3
                    ? '#FFE0B2'
                    : '#F4F3EE';

                return (
                  <View key={player.name} style={styles.playerCard}>
                    {/* Rank Number / Medal */}
                    <View
                      style={[
                        styles.rankBadge,
                        { backgroundColor: rankBadgeColor },
                      ]}
                    >
                      <Text style={styles.rankText}>#{rank}</Text>
                    </View>

                    {/* Player Info & Stats */}
                    <View style={styles.playerDetails}>
                      <Text style={styles.playerName}>{player.name}</Text>

                      <View style={styles.statsRow}>
                        {/* Imposter Wins */}
                        <View style={styles.statPillImposter}>
                          <User size={13} color={COLORS.primaryRed} strokeWidth={2.8} />
                          <Text style={styles.statPillTextImposter}>
                            {player.imposterWins}
                          </Text>
                        </View>

                        {/* Civilian Wins */}
                        <View style={styles.statPillCivilian}>
                          <User size={13} color={COLORS.secondaryTeal} strokeWidth={2.8} />
                          <Text style={styles.statPillTextCivilian}>
                            {player.civilianWins}
                          </Text>
                        </View>

                        {/* Total Games Played */}
                        <Text style={styles.totalGamesText}>
                          {player.totalGames} jogos
                        </Text>
                      </View>
                    </View>

                    {/* Total Wins Pill */}
                    <View style={styles.totalWinsContainer}>
                      <Text style={styles.totalWinsNumber}>{player.totalWins}</Text>
                      <Text style={styles.totalWinsLabel}>Vitórias</Text>
                    </View>
                  </View>
                );
              })
            )}
          </ScrollView>

          {/* Footer Actions */}
          {scoresList.length > 0 && (
            <View style={styles.footerActions}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleResetPress}
                style={styles.resetBtn}
              >
                <Trash2 size={18} color={COLORS.primaryRed} strokeWidth={2.6} />
                <Text style={styles.resetBtnText}>
                  {t(language, 'resetScoreboardBtn')}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  modalContainer: {
    width: '100%',
    maxHeight: '85%',
    backgroundColor: COLORS.background,
    borderRadius: 26,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
  },
  headerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trophyCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.accentYellow,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  modalSubtitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 1,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    paddingVertical: 12,
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 20,
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginVertical: 4.5,
  },
  rankBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rankText: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  playerDetails: {
    flex: 1,
  },
  playerName: {
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statPillImposter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFEBEE',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.primaryRed,
    paddingVertical: 2,
    paddingHorizontal: 6,
    gap: 3,
  },
  statPillTextImposter: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.primaryRed,
  },
  statPillCivilian: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E0F2F1',
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: COLORS.secondaryTeal,
    paddingVertical: 2,
    paddingHorizontal: 6,
    gap: 3,
  },
  statPillTextCivilian: {
    fontSize: 12,
    fontWeight: '900',
    color: COLORS.secondaryTeal,
  },
  totalGamesText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginLeft: 4,
  },
  totalWinsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accentYellow,
    borderRadius: 14,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    paddingVertical: 6,
    paddingHorizontal: 10,
    minWidth: 54,
  },
  totalWinsNumber: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  totalWinsLabel: {
    fontSize: 9.5,
    fontWeight: '900',
    color: COLORS.textDark,
    textTransform: 'uppercase',
  },
  footerActions: {
    paddingTop: 10,
    alignItems: 'center',
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  resetBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primaryRed,
  },
});
