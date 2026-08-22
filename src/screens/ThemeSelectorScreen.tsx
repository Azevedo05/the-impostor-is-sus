import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dices } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { CATEGORIES_DATA } from '../data/categories';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';
import { CategoryCard } from '../components/game/CategoryCard';

export const ThemeSelectorScreen: React.FC = () => {
  const {
    language,
    settings,
    setScreen,
    toggleCategory,
    selectAllCategories,
    startGameRoles,
  } = useGameStore();

  const handleStartGame = () => {
    if (settings.selectedCategories.length === 0) {
      alert(t(language, 'noThemesSelected'));
      return;
    }
    const success = startGameRoles();
    if (!success) {
      alert(t(language, 'minPlayersWarning'));
    }
  };

  const isAllSelected =
    settings.selectedCategories.length === CATEGORIES_DATA.length;

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Title and Back Arrow */}
      <HeaderBar
        title={t(language, 'themeTitle')}
        onBack={() => setScreen('GAME_SETUP')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Subtitle directly below Header */}
        <Text style={styles.instructionText}>
          {t(language, 'themeSubtitle')}
        </Text>

        {/* Action Button: 'Todos' */}
        <View style={styles.topActionsRow}>
          <BouncyButton
            title={t(language, 'randomAll')}
            size="normal"
            bgColor={isAllSelected ? COLORS.accentYellow : COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<Dices size={22} color={COLORS.textDark} strokeWidth={2.6} />}
            onPress={selectAllCategories}
          />
        </View>

        {/* 2-Column Grid of Categories */}
        <View style={styles.gridContainer}>
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = settings.selectedCategories.includes(cat.id);
            return (
              <View key={cat.id} style={styles.gridItemWrapper}>
                <CategoryCard
                  category={cat}
                  isSelected={isSelected}
                  language={language}
                  onPress={() => toggleCategory(cat.id)}
                />
              </View>
            );
          })}
        </View>

        {/* Start Game Action Button */}
        <View style={styles.startBtnWrapper}>
          <BouncyButton
            title={t(language, 'continue')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            onPress={handleStartGame}
          />
        </View>
      </ScrollView>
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
    paddingBottom: 40,
  },
  instructionText: {
    fontSize: 14,
    fontFamily: Platform.select({ ios: 'Helvetica Neue', android: 'Roboto', default: 'sans-serif' }),
    fontWeight: '800',
    color: '#666666',
    textAlign: 'center',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  topActionsRow: {
    marginBottom: 20,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridItemWrapper: {
    width: '48%',
    marginBottom: 14,
  },
  startBtnWrapper: {
    marginTop: 8,
    marginBottom: 16,
  },
});
