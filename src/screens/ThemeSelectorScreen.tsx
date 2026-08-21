import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Dices, Plus, Trash2, Sparkles } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { CATEGORIES_DATA } from '../data/categories';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';
import { CategoryCard } from '../components/game/CategoryCard';
import { CreateThemeModal } from '../components/game/CreateThemeModal';

export const ThemeSelectorScreen: React.FC = () => {
  const {
    language,
    settings,
    customCategories,
    setScreen,
    toggleCategory,
    selectAllCategories,
    startGameRoles,
    setCreateThemeOpen,
    deleteCustomCategory,
  } = useGameStore();

  const allCategories = [...CATEGORIES_DATA, ...customCategories];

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

  const handleDeleteCustom = (catId: string, catName: string) => {
    Alert.alert(
      t(language, 'deleteThemeConfirm'),
      catName,
      [
        { text: t(language, 'cancel'), style: 'cancel' },
        {
          text: t(language, 'save'),
          style: 'destructive',
          onPress: () => deleteCustomCategory(catId),
        },
      ]
    );
  };

  const isAllSelected =
    settings.selectedCategories.length === allCategories.length;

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

        {/* Action Row: 'Todos' + '+ Criar Tema' */}
        <View style={styles.topActionsRow}>
          <View style={{ flex: 1 }}>
            <BouncyButton
              title={t(language, 'randomAll')}
              size="normal"
              bgColor={isAllSelected ? COLORS.accentYellow : COLORS.secondaryTeal}
              textColor={COLORS.textDark}
              icon={<Dices size={22} color={COLORS.textDark} strokeWidth={2.6} />}
              onPress={selectAllCategories}
            />
          </View>

          <View style={{ flex: 1 }}>
            <BouncyButton
              title={t(language, 'createThemeBtn')}
              size="normal"
              bgColor="#FFFFFF"
              textColor={COLORS.textDark}
              icon={<Plus size={22} color={COLORS.textDark} strokeWidth={2.8} />}
              onPress={() => setCreateThemeOpen(true)}
            />
          </View>
        </View>

        {/* 2-Column Grid of Categories */}
        <View style={styles.gridContainer}>
          {allCategories.map((cat) => {
            const isSelected = settings.selectedCategories.includes(cat.id);
            return (
              <View key={cat.id} style={styles.gridItemWrapper}>
                <View style={{ position: 'relative' }}>
                  <CategoryCard
                    category={cat}
                    isSelected={isSelected}
                    language={language}
                    onPress={() => toggleCategory(cat.id)}
                  />

                  {/* Custom Theme Delete Badge */}
                  {cat.isCustom && (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      onPress={() =>
                        handleDeleteCustom(
                          cat.id,
                          language === 'pt-PT' ? cat.pt.name : cat.en.name
                        )
                      }
                      style={styles.deleteCustomBtn}
                    >
                      <Trash2 size={13} color="#FFFFFF" strokeWidth={2.6} />
                    </TouchableOpacity>
                  )}
                </View>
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

      {/* Modal for Creating Custom Theme */}
      <CreateThemeModal />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: Platform.OS === 'android' ? 28 : 20,
  },
  instructionText: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginTop: 2,
    marginBottom: 10,
  },
  topActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: -4,
  },
  gridItemWrapper: {
    width: '50%',
    padding: 4,
  },
  deleteCustomBtn: {
    position: 'absolute',
    top: 6,
    left: 6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primaryRed,
    borderWidth: 1.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  startBtnWrapper: {
    marginTop: 14,
    paddingHorizontal: 4,
  },
});
