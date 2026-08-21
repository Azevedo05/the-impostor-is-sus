import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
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
import { BouncyButton } from '../components/common/BouncyButton';

export const SettingsModal: React.FC = () => {
  const { activeModal, setActiveModal, language, setLanguage } = useGameStore();

  const isVisible = activeModal === 'SETTINGS';

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={false}
      onRequestClose={() => setActiveModal('NONE')}
    >
      <SafeAreaView style={styles.safeArea}>
        <HeaderBar
          title={t(language, 'settingsTitle')}
          onClose={() => setActiveModal('NONE')}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Language Selector */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Globe size={24} color={COLORS.textDark} strokeWidth={2.5} />
              <Text style={styles.cardTitle}>{t(language, 'languageOption')}</Text>
            </View>

            <View style={styles.langChoiceRow}>
              <TouchableOpacity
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

          {/* About App */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Info size={24} color={COLORS.textDark} strokeWidth={2.5} />
              <Text style={styles.cardTitle}>{t(language, 'aboutApp')}</Text>
            </View>
            <Text style={styles.aboutText}>The Imposter is Sus</Text>
            <Text style={styles.versionText}>{t(language, 'version')}</Text>
          </View>

          {/* Close */}
          <View style={styles.bottomBtn}>
            <BouncyButton
              title={t(language, 'close')}
              size="large"
              bgColor={COLORS.secondaryTeal}
              textColor={COLORS.textDark}
              onPress={() => setActiveModal('NONE')}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    paddingBottom: Platform.OS === 'android' ? 28 : 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    padding: 18,
    marginVertical: 6,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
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
    borderWidth: 2.5,
    borderColor: COLORS.darkBorder,
    backgroundColor: '#FFFFFF',
    marginVertical: 4,
  },
  choiceBtnActive: {
    backgroundColor: COLORS.accentYellow,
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
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  bottomBtn: {
    marginTop: 16,
  },
});
