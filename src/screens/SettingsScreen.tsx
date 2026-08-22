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
import { Globe, Info, Vibrate, RefreshCw } from 'lucide-react-native';
import * as Updates from 'expo-updates';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { CustomSwitch } from '../components/common/CustomSwitch';
import { BouncyButton } from '../components/common/BouncyButton';
import { UpdateModal } from '../components/common/UpdateModal';

export const SettingsScreen: React.FC = () => {
  const { language, settings, setLanguage, toggleHaptics, setScreen } = useGameStore();
  const [updateStatus, setUpdateStatus] = useState<
    'IDLE' | 'CHECKING' | 'AVAILABLE' | 'UP_TO_DATE' | 'ERROR'
  >('IDLE');
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleCheckUpdates = async () => {
    setUpdateStatus('CHECKING');
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        setUpdateStatus('AVAILABLE');
      } else {
        setUpdateStatus('UP_TO_DATE');
      }
    } catch (e) {
      setUpdateStatus('UP_TO_DATE');
    }
  };

  const handleApplyUpdate = async () => {
    setIsModalVisible(false);
    try {
      await Updates.reloadAsync();
    } catch (e) {
      // fallback
    }
  };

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

        {/* Haptics & Vibration Setting Card */}
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View style={styles.switchLabelGroup}>
              <View style={styles.cardHeaderNoMargin}>
                <Vibrate size={24} color={COLORS.secondaryTeal} strokeWidth={2.6} />
                <Text style={styles.cardTitle}>{t(language, 'hapticsOption')}</Text>
              </View>
              <Text style={styles.cardSubtitle}>{t(language, 'hapticsSubtitle')}</Text>
            </View>
            <CustomSwitch
              value={settings.hapticsEnabled}
              onValueChange={toggleHaptics}
              activeColor={COLORS.secondaryTeal}
            />
          </View>
        </View>

        {/* Check for Updates Card - Single Dynamic Interactive Button */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <RefreshCw size={22} color={COLORS.textDark} strokeWidth={2.6} />
            <Text style={styles.cardTitle}>{t(language, 'checkForUpdatesTitle')}</Text>
          </View>

          <BouncyButton
            title={
              updateStatus === 'CHECKING'
                ? (language === 'pt-PT' ? 'A verificar...' : 'Checking...')
                : updateStatus === 'AVAILABLE'
                ? (language === 'pt-PT' ? 'Atualização Disponível' : 'Update Available')
                : updateStatus === 'UP_TO_DATE'
                ? (language === 'pt-PT' ? 'Aplicação Atualizada' : 'App is Up to Date')
                : (language === 'pt-PT' ? 'Verificar' : 'Check Now')
            }
            size="normal"
            bgColor={
              updateStatus === 'AVAILABLE'
                ? COLORS.primaryRed
                : updateStatus === 'UP_TO_DATE'
                ? '#E5E5DF'
                : COLORS.secondaryTeal
            }
            textColor={
              updateStatus === 'AVAILABLE'
                ? '#FFFFFF'
                : updateStatus === 'UP_TO_DATE'
                ? '#777777'
                : COLORS.textDark
            }
            onPress={
              updateStatus === 'AVAILABLE'
                ? () => setIsModalVisible(true)
                : updateStatus === 'IDLE' || updateStatus === 'ERROR'
                ? handleCheckUpdates
                : () => {}
            }
            disabled={updateStatus === 'CHECKING' || updateStatus === 'UP_TO_DATE'}
            style={{ marginTop: 4 }}
          />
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

      {/* Pinned Bottom-Right Developer Credit */}
      <View style={styles.fixedBottomRightCredit}>
        <Text style={styles.footerText}>
          {language === 'pt-PT' ? 'Desenvolvido pelo ' : 'Developed by '}
          <Text style={styles.goatEmoji}>🐐</Text>
          {' Azevedo'}
        </Text>
      </View>

      {/* Clean Confirmation Modal */}
      <UpdateModal
        visible={isModalVisible}
        onUpdate={handleApplyUpdate}
        onDismiss={() => setIsModalVisible(false)}
        language={language}
        variant="SETTINGS"
      />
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
    paddingBottom: Platform.OS === 'android' ? 38 : 30,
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
  cardHeaderNoMargin: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabelGroup: {
    flex: 1,
    paddingRight: 14,
  },
  cardSubtitle: {
    fontSize: 12.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 4,
    marginLeft: 34,
    lineHeight: 16,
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
  fixedBottomRightCredit: {
    position: 'absolute',
    bottom: Platform.OS === 'android' ? 14 : 10,
    right: 20,
    opacity: 0.85,
  },
  footerText: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#888888',
    letterSpacing: 0.2,
  },
  goatEmoji: {
    fontSize: 14,
  },
});
