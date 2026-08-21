import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  TouchableOpacity,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import { Globe, Info, X } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';

export const SettingsModal: React.FC = () => {
  const { activeModal, setActiveModal, language, setLanguage } = useGameStore();

  const isVisible = activeModal === 'SETTINGS';

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      statusBarTranslucent={true}
      onRequestClose={() => setActiveModal('NONE')}
    >
      <TouchableWithoutFeedback onPress={() => setActiveModal('NONE')}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetContainer}>
              {/* Comic Drag Handle Pill */}
              <View style={styles.dragPill} />

              {/* Sheet Header with Title and Close Icon */}
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>{t(language, 'settingsTitle')}</Text>
                <TouchableOpacity
                  activeOpacity={0.75}
                  onPress={() => setActiveModal('NONE')}
                  style={styles.closeIconBtn}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <X size={20} color={COLORS.textDark} strokeWidth={3} />
                </TouchableOpacity>
              </View>

              <ScrollView
                showsVerticalScrollIndicator={false}
                bounces={false}
                contentContainerStyle={styles.scrollBody}
              >
                {/* Language Selector */}
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Globe size={22} color={COLORS.textDark} strokeWidth={2.6} />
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

                {/* About App */}
                <View style={styles.card}>
                  <View style={styles.cardHeader}>
                    <Info size={22} color={COLORS.textDark} strokeWidth={2.6} />
                    <Text style={styles.cardTitle}>{t(language, 'aboutApp')}</Text>
                  </View>
                  <Text style={styles.aboutText}>The Imposter is Sus</Text>
                  <Text style={styles.versionText}>{t(language, 'version')}</Text>
                </View>
              </ScrollView>

              {/* Bottom Action: Fechar snug at bottom */}
              <View style={styles.bottomAction}>
                <BouncyButton
                  title={t(language, 'close')}
                  size="large"
                  bgColor={COLORS.secondaryTeal}
                  textColor={COLORS.textDark}
                  onPress={() => setActiveModal('NONE')}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: COLORS.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 3.2,
    borderBottomWidth: 0,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'android' ? 24 : 32,
    maxHeight: '90%',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 10,
  },
  dragPill: {
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#D6D3C8',
    alignSelf: 'center',
    marginBottom: 8,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1.5,
    borderBottomColor: '#EBE9DE',
    marginBottom: 8,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
    letterSpacing: -0.3,
  },
  closeIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  scrollBody: {
    paddingVertical: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    padding: 14,
    marginVertical: 5,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '900',
    color: COLORS.textDark,
    marginLeft: 8,
  },
  langChoiceRow: {
    marginTop: 2,
  },
  choiceBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    backgroundColor: '#FAF9F4',
    marginVertical: 3,
  },
  choiceBtnActive: {
    backgroundColor: COLORS.accentYellow,
    borderColor: COLORS.darkBorder,
  },
  choiceText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  choiceTextActive: {
    fontWeight: '900',
  },
  aboutText: {
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  versionText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 2,
  },
  bottomAction: {
    marginTop: 10,
  },
});
