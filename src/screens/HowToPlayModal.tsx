import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  Platform,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Eye, MessageSquare, CheckSquare } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';
import { BouncyButton } from '../components/common/BouncyButton';

export const HowToPlayModal: React.FC = () => {
  const { activeModal, setActiveModal, language } = useGameStore();

  const isVisible = activeModal === 'HOW_TO_PLAY';

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={false}
      onRequestClose={() => setActiveModal('NONE')}
    >
      <SafeAreaView style={styles.safeArea}>
        <HeaderBar
          title={t(language, 'howToPlayTitle')}
          onClose={() => setActiveModal('NONE')}
        />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Step 1 */}
          <View style={styles.stepCard}>
            <View style={styles.iconCircle}>
              <Eye size={28} color={COLORS.textDark} strokeWidth={2.5} />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                {t(language, 'rulesStep1Title')}
              </Text>
              <Text style={styles.stepDesc}>
                {t(language, 'rulesStep1Desc')}
              </Text>
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.stepCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: COLORS.accentYellow },
              ]}
            >
              <MessageSquare size={28} color={COLORS.textDark} strokeWidth={2.5} />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                {t(language, 'rulesStep2Title')}
              </Text>
              <Text style={styles.stepDesc}>
                {t(language, 'rulesStep2Desc')}
              </Text>
            </View>
          </View>

          {/* Step 3 */}
          <View style={styles.stepCard}>
            <View
              style={[
                styles.iconCircle,
                { backgroundColor: '#FF8A80' },
              ]}
            >
              <CheckSquare size={28} color={COLORS.textDark} strokeWidth={2.5} />
            </View>
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                {t(language, 'rulesStep3Title')}
              </Text>
              <Text style={styles.stepDesc}>
                {t(language, 'rulesStep3Desc')}
              </Text>
            </View>
          </View>

          {/* Close Button */}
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
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 28) + 6 : 4,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'android' ? 36 : 24,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    padding: 16,
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.secondaryTeal,
    borderWidth: 2.5,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 4,
  },
  stepDesc: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textMuted,
    lineHeight: 19,
  },
  bottomBtn: {
    marginTop: 20,
  },
});
