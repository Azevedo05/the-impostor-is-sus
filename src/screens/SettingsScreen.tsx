import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Globe, Info } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';

export const SettingsScreen: React.FC = () => {
  const { language, setLanguage, setScreen } = useGameStore();

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Title and Back Arrow */}
      <HeaderBar
        title={t(language, 'settingsTitle')}
        onBack={() => setScreen('MAIN_MENU')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Language Selector Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Globe size={24} color={COLORS.textDark} strokeWidth={2.6} />
            <Text style={styles.cardTitle}>{t(language, 'languageOption')}</Text>
          </View>

          <View style={styles.langChoiceRow}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setLanguage('pt-PT')}
              style={[
                styles.choiceBtn,
                language === 'pt-PT' && styles.choiceBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.choiceText,
                  language === 'pt-PT' && styles.choiceTextActive,
                ]}
              >
                🇵🇹 Português (PT)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setLanguage('en')}
              style={[
                styles.choiceBtn,
                language === 'en' && styles.choiceBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.choiceText,
                  language === 'en' && styles.choiceTextActive,
                ]}
              >
                🇬🇧 English (EN)
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About App Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Info size={24} color={COLORS.textDark} strokeWidth={2.6} />
            <Text style={styles.cardTitle}>{t(language, 'aboutApp')}</Text>
          </View>
          <Text style={styles.aboutText}>The Imposter is Sus</Text>
          <Text style={styles.versionText}>{t(language, 'version')}</Text>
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
    paddingBottom: Platform.OS === 'android' ? 28 : 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    padding: 18,
    marginVertical: 6,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textDark,
    marginLeft: 10,
  },
  langChoiceRow: {
    marginTop: 2,
  },
  choiceBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    backgroundColor: '#FAF9F4',
    marginVertical: 4,
  },
  choiceBtnActive: {
    backgroundColor: COLORS.accentYellow,
    borderColor: COLORS.darkBorder,
  },
  choiceText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  choiceTextActive: {
    fontWeight: '900',
  },
  aboutText: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  versionText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 3,
  },
});
