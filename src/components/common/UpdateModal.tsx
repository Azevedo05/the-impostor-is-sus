import React from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableWithoutFeedback,
  Platform,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import { BouncyButton } from './BouncyButton';

interface UpdateModalProps {
  visible: boolean;
  onUpdate: () => void;
  onDismiss: () => void;
  language: 'pt-PT' | 'en';
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  visible,
  onUpdate,
  onDismiss,
  language,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={onDismiss}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalCard}>
              {/* Question Title */}
              <Text style={styles.title}>
                {language === 'pt-PT'
                  ? 'Deseja atualizar agora a aplicação?'
                  : 'Do you want to update the app now?'}
              </Text>

              {/* Side-by-Side Yes/No Buttons */}
              <View style={styles.buttonsRow}>
                <View style={styles.buttonWrapper}>
                  <BouncyButton
                    title={language === 'pt-PT' ? 'Não' : 'No'}
                    size="normal"
                    bgColor="#FFFFFF"
                    textColor={COLORS.textDark}
                    onPress={onDismiss}
                  />
                </View>

                <View style={styles.buttonWrapper}>
                  <BouncyButton
                    title={language === 'pt-PT' ? 'Sim' : 'Yes'}
                    size="normal"
                    bgColor={COLORS.primaryRed}
                    textColor="#FFFFFF"
                    onPress={onUpdate}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    padding: 24,
    alignItems: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 5, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
  },
  title: {
    fontSize: 19,
    fontFamily: Platform.select({ ios: 'Helvetica Neue', android: 'Roboto', default: 'sans-serif' }),
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 25,
    letterSpacing: -0.2,
  },
  buttonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  buttonWrapper: {
    flex: 1,
  },
});
