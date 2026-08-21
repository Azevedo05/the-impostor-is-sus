import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  ScrollView,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  Easing,
} from 'react-native-reanimated';
import { Eye, MessageSquare, CheckSquare } from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { BouncyButton } from '../components/common/BouncyButton';

export const HowToPlayModal: React.FC = () => {
  const { activeModal, setActiveModal, language } = useGameStore();

  const isVisible = activeModal === 'HOW_TO_PLAY';

  if (!isVisible) return null;

  return (
    <Modal
      visible={isVisible}
      animationType="none"
      transparent={true}
      statusBarTranslucent={true}
      onRequestClose={() => setActiveModal('NONE')}
    >
      <TouchableWithoutFeedback onPress={() => setActiveModal('NONE')}>
        <Animated.View
          entering={FadeIn.duration(260).easing(Easing.out(Easing.quad))}
          exiting={FadeOut.duration(200).easing(Easing.in(Easing.quad))}
          style={styles.backdrop}
        >
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <Animated.View
              entering={SlideInDown.duration(280).easing(Easing.out(Easing.cubic))}
              exiting={SlideOutDown.duration(220).easing(Easing.in(Easing.cubic))}
              style={styles.sheetContainer}
            >
              {/* Comic Drag Handle Pill */}
              <View style={styles.dragPill} />

              {/* Clean Sheet Title - No separator line, no top X icon */}
              <View style={styles.sheetHeader}>
                <Text style={styles.sheetTitle}>{t(language, 'howToPlayTitle')}</Text>
              </View>

              {/* Scrollable Rules Content */}
              <ScrollView
                showsVerticalScrollIndicator={false}
                bounces={false}
                contentContainerStyle={styles.scrollBody}
              >
                {/* Step 1 */}
                <View style={styles.stepCard}>
                  <View style={styles.iconCircle}>
                    <Eye size={24} color={COLORS.textDark} strokeWidth={2.6} />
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
                    <MessageSquare size={24} color={COLORS.textDark} strokeWidth={2.6} />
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
                    <CheckSquare size={24} color={COLORS.textDark} strokeWidth={2.6} />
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
            </Animated.View>
          </TouchableWithoutFeedback>
        </Animated.View>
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
    marginBottom: 10,
  },
  sheetHeader: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 6,
    marginBottom: 4,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.textDark,
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  scrollBody: {
    paddingVertical: 2,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    padding: 14,
    marginVertical: 5,
    alignItems: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.textDark,
    marginBottom: 3,
  },
  stepDesc: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textMuted,
    lineHeight: 18,
  },
  bottomAction: {
    marginTop: 10,
  },
});
