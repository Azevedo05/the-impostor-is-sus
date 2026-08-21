import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Plus,
  X,
  Search,
  User,
  UserX,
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
import { DraggablePlayerList } from '../components/game/DraggablePlayerList';
import { TimerOption } from '../types/game';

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

  const handleAddPlayer = () => {
    const newId = addPlayer('');
    // Auto-focus and highlight the new player input immediately
    setTimeout(() => {
      if (newId && inputRefs.current[newId]) {
        inputRefs.current[newId]?.focus();
      }
    }, 60);
  };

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
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <HeaderBar
        title={t(language, 'setupTitle')}
        onBack={() => setScreen('MAIN_MENU')}
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Reorderable / Draggable Player List */}
          <DraggablePlayerList
            players={players}
            onUpdateName={updatePlayerName}
            onRemovePlayer={removePlayer}
            onSetPlayers={setPlayers}
            inputRefs={inputRefs}
            placeholderText={t(language, 'playerPlaceholder')}
          />

          {/* Add Player Button */}
          <BouncyButton
            title={t(language, 'addPlayer')}
            bgColor={COLORS.secondaryTeal}
            textColor={COLORS.textDark}
            icon={<Plus size={22} color={COLORS.textDark} strokeWidth={3} />}
            onPress={handleAddPlayer}
            style={{ marginVertical: 6 }}
          />

          {/* Clean & Balanced Imposter Configuration Card */}
          <View style={styles.imposterCard}>
            <View style={styles.imposterHeaderRow}>
              <View style={styles.imposterTitleGroup}>
                <View style={styles.imposterIconCircle}>
                  <UserX size={22} color={COLORS.primaryRed} strokeWidth={2.8} />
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
                  <User size={22} color={COLORS.primaryRed} strokeWidth={2.8} />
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 6 : 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'android' ? 36 : 24,
  },
  playerList: {
    marginBottom: 4,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    marginVertical: 5,
    paddingHorizontal: 12,
    paddingVertical: 10,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  playerAvatarBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  playerAvatarNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  playerInput: {
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    color: COLORS.textDark,
    paddingVertical: 4,
  },
  playerActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  reorderBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5F4EE',
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  reorderBtnDisabled: {
    opacity: 0.35,
    backgroundColor: '#FAF9F5',
    borderColor: '#D8D6CC',
  },
  deleteIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryRed,
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  imposterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 8,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  imposterHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 10,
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
    paddingTop: 10,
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
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  settingItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  settingItemColumn: {
    paddingVertical: 10,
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
    marginTop: 10,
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
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2.5 },
    shadowOpacity: 0.12,
    shadowRadius: 1,
    elevation: 2,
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
    marginTop: 14,
  },
});
