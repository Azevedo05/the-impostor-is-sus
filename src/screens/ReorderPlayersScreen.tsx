import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ArrowUpDown,
  Check,
  ArrowLeftRight,
} from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';

export const ReorderPlayersScreen: React.FC = () => {
  const { language, players, setPlayers, setScreen } = useGameStore();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleCardPress = (id: string) => {
    if (!selectedId) {
      // Select first player
      setSelectedId(id);
    } else if (selectedId === id) {
      // Deselect if tapping the same player
      setSelectedId(null);
    } else {
      // Swap positions between selectedId and this player
      const indexA = players.findIndex((p) => p.id === selectedId);
      const indexB = players.findIndex((p) => p.id === id);

      if (indexA !== -1 && indexB !== -1) {
        const updated = [...players];
        const temp = updated[indexA];
        updated[indexA] = updated[indexB];
        updated[indexB] = temp;
        setPlayers(updated);
      }
      setSelectedId(null);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderBar
        title={language === 'pt-PT' ? 'Organizar Jogadores' : 'Organize Players'}
        onBack={() => setScreen('GAME_SETUP')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Instruction Banner */}
        <View style={[styles.bannerCard, selectedId && styles.bannerCardActive]}>
          <View style={styles.bannerIconWrapper}>
            <ArrowUpDown
              size={20}
              color={selectedId ? COLORS.textDark : '#888888'}
              strokeWidth={2.8}
            />
          </View>
          <Text style={styles.bannerText}>
            {selectedId
              ? language === 'pt-PT'
                ? 'Agora toca no jogador com quem queres trocar!'
                : 'Now tap the player you want to swap with!'
              : language === 'pt-PT'
              ? 'Toca num jogador para selecionar e noutro para trocar de lugar.'
              : 'Tap a player to select and another to swap places.'}
          </Text>
        </View>

        {/* Players List */}
        <View style={styles.listContainer}>
          {players.map((item, index) => {
            const isSelected = selectedId === item.id;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.82}
                onPress={() => handleCardPress(item.id)}
                style={[
                  styles.playerRow,
                  isSelected && styles.playerRowSelected,
                ]}
              >
                {/* Number Badge */}
                <View
                  style={[
                    styles.playerAvatarBadge,
                    isSelected && styles.playerAvatarBadgeSelected,
                  ]}
                >
                  <Text style={styles.playerAvatarNumber}>{index + 1}</Text>
                </View>

                {/* Player Name */}
                <View style={styles.nameContainer}>
                  <Text style={styles.playerNameText} numberOfLines={1}>
                    {item.name || `${t(language, 'playerPlaceholder')} ${index + 1}`}
                  </Text>
                </View>

                {/* Swap Icon Indicator */}
                <View
                  style={[
                    styles.swapIndicatorBadge,
                    isSelected && styles.swapIndicatorBadgeActive,
                  ]}
                >
                  <ArrowLeftRight
                    size={18}
                    color={isSelected ? COLORS.textDark : '#9E9E9E'}
                    strokeWidth={2.6}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Done Button Fixed at Bottom */}
      <View style={styles.bottomFixedContainer}>
        <BouncyButton
          title={language === 'pt-PT' ? 'Concluir' : 'Done'}
          size="large"
          bgColor={COLORS.secondaryTeal}
          textColor={COLORS.textDark}
          icon={<Check size={22} color={COLORS.textDark} strokeWidth={3} />}
          onPress={() => setScreen('GAME_SETUP')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },
  bannerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F4EE',
    borderRadius: 16,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  bannerCardActive: {
    backgroundColor: COLORS.accentYellowLight,
    borderColor: COLORS.darkBorder,
  },
  bannerIconWrapper: {
    marginRight: 10,
  },
  bannerText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '800',
    color: COLORS.textDark,
    lineHeight: 18,
  },
  listContainer: {
    marginBottom: 16,
  },
  playerRow: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 14,
    marginVertical: 4.5,
  },
  playerRowSelected: {
    backgroundColor: '#FFF9C4',
    borderColor: COLORS.darkBorder,
    borderWidth: 3.2,
    transform: [{ scale: 1.015 }],
  },
  playerAvatarBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  playerAvatarBadgeSelected: {
    backgroundColor: COLORS.accentYellow,
  },
  playerAvatarNumber: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  nameContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  playerNameText: {
    fontSize: 16.5,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  swapIndicatorBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F5F4EE',
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  swapIndicatorBadgeActive: {
    backgroundColor: COLORS.accentYellow,
  },
  bottomFixedContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'android' ? 24 : 16,
    backgroundColor: COLORS.background,
  },
});
