import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ArrowLeft, X, RotateCcw } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';

interface HeaderBarProps {
  title?: string;
  onBack?: () => void;
  onRestart?: () => void;
  onClose?: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  title,
  onBack,
  onRestart,
  onClose,
}) => {
  return (
    <View style={styles.header}>
      {onRestart ? (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onRestart}
          style={styles.circleBtn}
        >
          <RotateCcw size={22} color={COLORS.textDark} strokeWidth={2.8} />
        </TouchableOpacity>
      ) : onBack ? (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.circleBtn}
        >
          <ArrowLeft size={22} color={COLORS.textDark} strokeWidth={3} />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}

      {title ? <Text style={styles.titleText}>{title}</Text> : null}

      {onClose ? (
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onClose}
          style={styles.circleBtn}
        >
          <X size={22} color={COLORS.textDark} strokeWidth={3} />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 15,
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2.5,
    borderColor: COLORS.darkBorder,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  placeholder: {
    width: 44,
    height: 44,
  },
  titleText: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
  },
});
