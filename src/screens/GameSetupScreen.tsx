import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Plus,
  X,
  Search,
  User,
  Glasses,
  Clock,
  Minus,
  Infinity as InfinityIcon,
} from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';
import { CustomSwitch } from '../components/common/CustomSwitch';
import { PlayerList } from '../components/game/PlayerList';
import { TimerOption } from '../types/game';

const { width } = Dimensions.get('window');

export const GameSetupScreen: React.FC = () => {
  const {
    language,
    players,
    settings,
    setScreen,
    addPlayer,
    updatePlayerName,
    removePlayer,
    setPlayers,
    setManualImposters,
    setImposterCount,
    toggleClues,
    toggleUndercover,
    setTimerDuration,
  } = useGameStore();

  const inputRefs = useRef<{ [id: string]: TextInput | null }>({});

  const maxImposters = Math.max(1, Math.floor(players.length / 2));

  const handleImposterIncrement = () => {
    if (settings.imposterCount < maxImposters) {
      setImposterCount(settings.imposterCount + 1);
    }
  };

  const handleImposterDecrement = () => {
    if (settings.imposterCount > 1) {
      setImposterCount(settings.imposterCount - 1);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <HeaderBar
        title={t(language, 'setupTitle')}
        onBack={() => setScreen('MAIN_MENU')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Simple Player List */}
        <PlayerList
          players={players}
          onUpdateName={updatePlayerName}
          onRemovePlayer={removePlayer}
          inputRefs={inputRefs}
          placeholderText={t(language, 'playerPlaceholder')}
        />

        {/* Add and Reorder Player Buttons */}
        <View style={styles.actionButtonsRow}>
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.actionButton}
            onPress={() => setScreen('REORDER_PLAYERS')}
          >
            <View style={styles.actionButtonInner}>
              <Text style={styles.actionButtonText}>
                {language === 'pt-PT' ? 'Reordenar' : 'Reorder'}
              </Text>
            </View>
          </TouchableOpacity>

          <View style={{ width: 12 }} />

          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.actionButton, styles.actionButtonPrimary]}
            onPress={() => {
              const newId = addPlayer('');
              setTimeout(() => {
                if (newId && inputRefs.current[newId]) {
                  inputRefs.current[newId]?.focus();
                }
              }, 60);
            }}
          >
            <View style={styles.actionButtonInner}>
              <Plus size={20} color="#FFFFFF" strokeWidth={3} />
              <Text style={[styles.actionButtonText, { color: '#FFFFFF', marginLeft: 4 }]}>
                {t(language, 'addPlayer')}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Clean & Balanced Imposter Configuration Card */}
        <View style={styles.imposterCard}>
          <View style={styles.imposterHeaderRow}>
            <View style={styles.imposterTitleGroup}>
              <View style={styles.imposterIconCircle}>
                <User size={22} color={COLORS.primaryRed} strokeWidth={2.8} />
              </View>
              <View>
                <Text style={styles.imposterCardTitle}>{t(language, 'impostersLabel')}</Text>
                <Text style={styles.imposterCardSubtitle}>
                  {`${language === 'pt-PT' ? 'Máximo' : 'Max'}: ${maxImposters}`}
                </Text>
              </View>
            </View>

            {/* Manual Switch */}
            <View style={styles.imposterToggleWrapper}>
              <Text style={styles.imposterToggleLabel}>{t(language, 'manualToggle')}</Text>
              <CustomSwitch
                value={settings.isManualImposters}
                onValueChange={setManualImposters}
                activeColor={COLORS.secondaryTeal}
              />
            </View>
          </View>

          <View style={styles.divider} />

          {/* Imposter Counter and Controls Row */}
          <View style={styles.imposterControlRow}>
            <View style={styles.imposterBadgePill}>
              <Text style={styles.imposterCountBig}>{settings.imposterCount}</Text>
              <Text style={styles.imposterCountSub}>
                {settings.imposterCount === 1
                  ? t(language, 'imposterSingular')
                  : t(language, 'impostersLabel')}
              </Text>
            </View>

            {/* Stepper with +/- */}
            <View
              style={[
                styles.stepperContainer,
                !settings.isManualImposters && styles.stepperDisabled,
              ]}
            >
              <TouchableOpacity
                onPress={handleImposterDecrement}
                disabled={!settings.isManualImposters || settings.imposterCount <= 1}
                style={styles.stepBtn}
                activeOpacity={0.7}
              >
                <Minus
                  size={20}
                  color={
                    !settings.isManualImposters || settings.imposterCount <= 1
                      ? '#BDBDBD'
                      : COLORS.textDark
                  }
                  strokeWidth={3}
                />
              </TouchableOpacity>

              <View style={styles.stepDivider} />

              <TouchableOpacity
                onPress={handleImposterIncrement}
                disabled={
                  !settings.isManualImposters ||
                  settings.imposterCount >= maxImposters
                }
                style={styles.stepBtn}
                activeOpacity={0.7}
              >
                <Plus
                  size={20}
                  color={
                    !settings.isManualImposters ||
                    settings.imposterCount >= maxImposters
                      ? '#BDBDBD'
                      : COLORS.textDark
                  }
                  strokeWidth={3}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Settings Box: Pistas, Modo Infiltrado, Tempo */}
        <View style={styles.settingsGroupCard}>
          {/* Pistas (Clues) */}
          <View style={styles.settingItemRow}>
            <View style={styles.settingTextContainer}>
              <View style={styles.settingLabelGroup}>
                <Search size={22} color="#FF9800" strokeWidth={3} />
                <Text style={styles.settingTitle}>{t(language, 'cluesLabel')}</Text>
              </View>
              <Text style={styles.settingSubtitle}>{t(language, 'cluesSubtitle')}</Text>
            </View>
            <CustomSwitch
              value={settings.cluesEnabled}
              onValueChange={toggleClues}
              activeColor={COLORS.accentYellow}
            />
          </View>

          <View style={styles.divider} />

          {/* Modo Infiltrado (Undercover) */}
          <View style={styles.settingItemRow}>
            <View style={styles.settingTextContainer}>
              <View style={styles.settingLabelGroup}>
                <Glasses size={22} color={COLORS.primaryRed} strokeWidth={2.8} />
                <Text style={styles.settingTitle}>{t(language, 'undercoverLabel')}</Text>
              </View>
              <Text style={styles.settingSubtitle}>{t(language, 'undercoverSubtitle')}</Text>
            </View>
            <CustomSwitch
              value={settings.undercoverEnabled}
              onValueChange={toggleUndercover}
              activeColor={COLORS.accentYellow}
            />
          </View>

          <View style={styles.divider} />

          {/* Tempo de Discussão (Timer) */}
          <View style={styles.settingItemColumn}>
            <View style={styles.settingLabelGroup}>
              <Clock size={22} color={COLORS.secondaryTeal} strokeWidth={2.8} />
              <Text style={styles.settingTitle}>{t(language, 'timerLabel')}</Text>
            </View>

            {/* 4 Comic Pill Buttons */}
            <View style={styles.timerPillsRow}>
              {[
                { id: 'none', label: '∞', isIcon: true },
                { id: '1min', label: '1m', isIcon: false },
                { id: '3min', label: '3m', isIcon: false },
                { id: '5min', label: '5m', isIcon: false },
              ].map((opt) => {
                const isSelected = settings.timerDuration === opt.id;
                return (
                  <TouchableOpacity
                    key={opt.id}
                    onPress={() => setTimerDuration(opt.id as TimerOption)}
                    style={[
                      styles.timerPillBtn,
                      isSelected && styles.timerPillBtnActive,
                    ]}
                    activeOpacity={0.75}
                  >
                    {opt.isIcon ? (
                      <InfinityIcon
                        size={24}
                        color={COLORS.textDark}
                        strokeWidth={3}
                      />
                    ) : (
                      <Text
                        style={[
                          styles.timerPillText,
                          isSelected && styles.timerPillTextActive,
                        ]}
                      >
                        {opt.label}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* Continue Button */}
        <View style={styles.continueSection}>
          <BouncyButton
            title={t(language, 'continue')}
            size="large"
            bgColor={COLORS.primaryRed}
            textColor="#FFFFFF"
            onPress={() => setScreen('THEME_SELECTOR')}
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
    paddingBottom: Platform.OS === 'android' ? 28 : 20,
  },
  playerList: {
    marginBottom: 4,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 12,
  },
  actionButton: {
    flex: 1,
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
  },
  actionButtonPrimary: {
    backgroundColor: COLORS.secondaryTeal,
  },
  actionButtonInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  imposterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 6,
  },
  imposterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 8,
  },
  imposterTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imposterIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFEBEE',
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  imposterCardTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  imposterCardSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 1,
  },
  imposterToggleWrapper: {
    alignItems: 'flex-end',
  },
  imposterToggleLabel: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.textDark,
    marginBottom: 3,
  },
  imposterControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  imposterBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.accentYellow,
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  imposterCountBig: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
    marginRight: 8,
  },
  imposterCountSub: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    overflow: 'hidden',
  },
  stepperDisabled: {
    opacity: 0.45,
    backgroundColor: '#F5F5F5',
  },
  stepBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDivider: {
    width: 2,
    height: '60%',
    backgroundColor: COLORS.darkBorder,
  },
  settingsGroupCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginVertical: 6,
  },
  settingItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  settingItemColumn: {
    paddingVertical: 8,
  },
  settingTextContainer: {
    flex: 1,
    paddingRight: 14,
  },
  settingLabelGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    marginLeft: 10,
  },
  settingSubtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textMuted,
    marginTop: 3,
    lineHeight: 16,
    marginLeft: 32,
  },
  divider: {
    height: 1.5,
    backgroundColor: '#F0EFE9',
    width: '100%',
    marginVertical: 2,
  },
  timerPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginHorizontal: -3,
  },
  timerPillBtn: {
    flex: 1,
    marginHorizontal: 3,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    backgroundColor: '#F7F6F0',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
  },
  timerPillBtnActive: {
    backgroundColor: COLORS.accentYellow,
  },
  timerPillText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#757575',
    textAlign: 'center',
  },
  timerPillTextActive: {
    color: COLORS.textDark,
    fontWeight: '900',
  },
  continueSection: {
    marginTop: 12,
  },
});
