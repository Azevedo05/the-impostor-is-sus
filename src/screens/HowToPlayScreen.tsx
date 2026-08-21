import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Users,
  Eye,
  MessageSquare,
  UserX,
  Clock,
  CheckSquare,
} from 'lucide-react-native';
import { COLORS } from '../constants/colors';
import { useGameStore } from '../store/useGameStore';
import { t } from '../i18n';
import { HeaderBar } from '../components/common/HeaderBar';

interface StepItem {
  number: number;
  titleKey: 'rulesStep1Title' | 'rulesStep2Title' | 'rulesStep3Title' | 'rulesStep4Title' | 'rulesStep5Title' | 'rulesStep6Title';
  descKey: 'rulesStep1Desc' | 'rulesStep2Desc' | 'rulesStep3Desc' | 'rulesStep4Desc' | 'rulesStep5Desc' | 'rulesStep6Desc';
  icon: React.ReactNode;
  iconBg: string;
}

export const HowToPlayScreen: React.FC = () => {
  const { language, setScreen } = useGameStore();

  const STEPS: StepItem[] = [
    {
      number: 1,
      titleKey: 'rulesStep1Title',
      descKey: 'rulesStep1Desc',
      icon: <Users size={24} color={COLORS.textDark} strokeWidth={2.6} />,
      iconBg: COLORS.secondaryTealLight,
    },
    {
      number: 2,
      titleKey: 'rulesStep2Title',
      descKey: 'rulesStep2Desc',
      icon: <Eye size={24} color={COLORS.textDark} strokeWidth={2.6} />,
      iconBg: COLORS.accentYellow,
    },
    {
      number: 3,
      titleKey: 'rulesStep3Title',
      descKey: 'rulesStep3Desc',
      icon: <MessageSquare size={24} color={COLORS.textDark} strokeWidth={2.6} />,
      iconBg: '#E1BEE7', // Soft Lilac
    },
    {
      number: 4,
      titleKey: 'rulesStep4Title',
      descKey: 'rulesStep4Desc',
      icon: <UserX size={24} color={COLORS.primaryRed} strokeWidth={2.8} />,
      iconBg: '#FFCDD2', // Soft Red
    },
    {
      number: 5,
      titleKey: 'rulesStep5Title',
      descKey: 'rulesStep5Desc',
      icon: <Clock size={24} color={COLORS.textDark} strokeWidth={2.6} />,
      iconBg: '#FFE0B2', // Soft Orange
    },
    {
      number: 6,
      titleKey: 'rulesStep6Title',
      descKey: 'rulesStep6Desc',
      icon: <CheckSquare size={24} color={COLORS.textDark} strokeWidth={2.6} />,
      iconBg: '#C8E6C9', // Soft Green
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header with Title and Back Arrow */}
      <HeaderBar
        title={t(language, 'howToPlayTitle')}
        onBack={() => setScreen('MAIN_MENU')}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 6 Step Cards */}
        {STEPS.map((step) => (
          <View key={step.number} style={styles.stepCard}>
            {/* Number Pill + Icon */}
            <View style={[styles.iconCircle, { backgroundColor: step.iconBg }]}>
              {step.icon}
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
            </View>

            {/* Step Content */}
            <View style={styles.stepContent}>
              <Text style={styles.stepTitle}>
                {t(language, step.titleKey)}
              </Text>
              <Text style={styles.stepDesc}>
                {t(language, step.descKey)}
              </Text>
            </View>
          </View>
        ))}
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
    paddingHorizontal: 18,
    paddingBottom: Platform.OS === 'android' ? 28 : 20,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    borderWidth: 2.8,
    borderColor: COLORS.darkBorder,
    padding: 14,
    marginVertical: 5,
    alignItems: 'center',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    position: 'relative',
  },
  stepNumberBadge: {
    position: 'absolute',
    top: -5,
    left: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16.5,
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
});
