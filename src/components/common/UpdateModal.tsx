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
  variant?: 'STARTUP' | 'SETTINGS';
}

export const UpdateModal: React.FC<UpdateModalProps> = ({
  visible,
  onUpdate,
  onDismiss,
  language,
  variant = 'STARTUP',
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
              {/* Modal Title depending on variant */}
              <Text style={styles.title}>
                {variant === 'SETTINGS'
                  ? (language === 'pt-PT'
                      ? 'Deseja atualizar agora a aplicação?'
                      : 'Do you want to update the app now?')
                  : (language === 'pt-PT'
                      ? 'Nova atualização disponível'
                      : 'New update available')}
              </Text>

              {/* Buttons depending on variant */}
              {variant === 'SETTINGS' ? (
                /* Settings Variant: Side-by-Side [ Não ] [ Sim ] */
                <View style={styles.sideBySideRow}>
                  <View style={styles.buttonFlex}>
                    <BouncyButton
                      title={language === 'pt-PT' ? 'Não' : 'No'}
                      size="normal"
                      bgColor="#FFFFFF"
                      textColor={COLORS.textDark}
                      onPress={onDismiss}
                    />
                  </View>

                  <View style={styles.buttonFlex}>
                    <BouncyButton
                      title={language === 'pt-PT' ? 'Sim' : 'Yes'}
                      size="normal"
                      bgColor={COLORS.primaryRed}
                      textColor="#FFFFFF"
                      onPress={onUpdate}
                    />
                  </View>
                </View>
              ) : (
                /* Startup Variant: [ Atualizar ] & [ Mais Tarde ] */
                <View style={styles.verticalStack}>
                  <BouncyButton
                    title={language === 'pt-PT' ? 'Atualizar' : 'Update'}
                    size="large"
                    bgColor={COLORS.primaryRed}
                    textColor="#FFFFFF"
                    onPress={onUpdate}
                  />

                  <BouncyButton
                    title={language === 'pt-PT' ? 'Mais Tarde' : 'Later'}
                    size="normal"
                    bgColor="#FFFFFF"
                    textColor={COLORS.textDark}
                    onPress={onDismiss}
                    style={{ marginTop: 10 }}
                  />
                </View>
              )}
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
    fontSize: 20,
    fontFamily: Platform.select({ ios: 'Helvetica Neue', android: 'Roboto', default: 'sans-serif' }),
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  sideBySideRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  buttonFlex: {
    flex: 1,
  },
  verticalStack: {
    width: '100%',
  },
});
