import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BookOpen, Settings } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';
import { GameLogo } from '../components/common/GameLogo';

export const MainMenuScreen: React.FC = () => {
  const {
    language,
    setScreen,
    setActiveModal,
  } = useGameStore();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Top Bar with Settings Icon Button in Top Right */}
        <View style={styles.topBar}>
          <View style={styles.topBarPlaceholder} />
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setActiveModal('SETTINGS')}
            style={styles.settingsIconBtn}
            accessibilityLabel={t(language, 'settings')}
          >
            <Settings size={24} color={COLORS.textDark} strokeWidth={2.6} />
          </TouchableOpacity>
        </View>

        {/* Center Vector Comic Title Logo - Zero Clipping on Any Screen */}
        <View style={styles.logoWrapper}>
          <GameLogo width={320} height={255} />
        </View>

        {/* Big Action Buttons */}
        <View style={styles.buttonGroup}>
          <BouncyButton
            title={t(language, 'play')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            onPress={() => setScreen('GAME_SETUP')}
          />

          <BouncyButton
            title={t(language, 'howToPlay')}
            size="normal"
            bgColor={COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<BookOpen size={24} color={COLORS.textDark} strokeWidth={2.8} />}
            onPress={() => setActiveModal('HOW_TO_PLAY')}
          />

          <BouncyButton
            title={t(language, 'settings')}
            size="normal"
            bgColor={COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<Settings size={24} color={COLORS.textDark} strokeWidth={2.8} />}
            onPress={() => setActiveModal('SETTINGS')}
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 8 : 6,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 22,
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'android' ? 30 : 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 4,
  },
  topBarPlaceholder: {
    width: 44,
  },
  settingsIconBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 1,
    elevation: 3,
  },
  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  buttonGroup: {
    width: '100%',
    paddingBottom: 15,
  },
});
