import React from 'react';
import {
  View,
  StyleSheet,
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
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Top Bar with How to Play (Left) and Settings (Right) */}
        <View style={styles.topBar}>
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setActiveModal('HOW_TO_PLAY')}
            style={styles.circleIconBtn}
            accessibilityLabel={t(language, 'howToPlay')}
          >
            <BookOpen size={24} color={COLORS.textDark} strokeWidth={2.6} />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={() => setActiveModal('SETTINGS')}
            style={styles.circleIconBtn}
            accessibilityLabel={t(language, 'settings')}
          >
            <Settings size={24} color={COLORS.textDark} strokeWidth={2.6} />
          </TouchableOpacity>
        </View>

        {/* Center Vector Comic Title Logo - Zero Clipping on Any Screen */}
        <View style={styles.logoWrapper}>
          <GameLogo width={330} height={265} />
        </View>

        {/* Hero Play Button */}
        <View style={styles.buttonGroup}>
          <BouncyButton
            title={t(language, 'play')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            onPress={() => setScreen('GAME_SETUP')}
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
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 22,
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'android' ? 24 : 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 6,
  },
  circleIconBtn: {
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
    marginVertical: 'auto',
    paddingVertical: 10,
  },
  buttonGroup: {
    width: '100%',
    paddingBottom: 10,
  },
});
