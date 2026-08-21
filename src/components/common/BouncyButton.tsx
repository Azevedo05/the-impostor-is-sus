import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { COLORS } from '../../constants/colors';
import { triggerPrimaryButtonHaptic } from '../../utils/haptics';

interface BouncyButtonProps {
  title: string;
  onPress: () => void;
  bgColor?: string;
  darkBorderColor?: string;
  shadowColor?: string;
  textColor?: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
  size?: 'normal' | 'large' | 'small';
}

export const BouncyButton: React.FC<BouncyButtonProps> = ({
  title,
  onPress,
  bgColor = COLORS.primaryRed,
  darkBorderColor = COLORS.darkBorder,
  shadowColor = COLORS.shadowDark,
  textColor = COLORS.textWhite,
  icon,
  style,
  textStyle,
  disabled = false,
  size = 'normal',
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const paddingV = size === 'large' ? 18 : size === 'small' ? 10 : 14;
  const fontSize = size === 'large' ? 24 : size === 'small' ? 15 : 18;

  const handlePress = () => {
    if (disabled) return;
    triggerPrimaryButtonHaptic();
    onPress();
  };

  return (
    <View style={[styles.container, style]}>
      {/* 3D Offset Shadow Block */}
      <View
        style={[
          styles.shadowLayer,
          {
            backgroundColor: shadowColor,
            borderRadius: 20,
            bottom: isPressed ? 0 : -5,
            left: 0,
            right: 0,
            top: isPressed ? 4 : 5,
          },
        ]}
      />

      {/* Surface Button */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={() => setIsPressed(true)}
        onPressOut={() => setIsPressed(false)}
        onPress={handlePress}
        disabled={disabled}
        style={[
          styles.buttonSurface,
          {
            backgroundColor: disabled ? '#E0E0E0' : bgColor,
            borderColor: darkBorderColor,
            paddingVertical: paddingV,
            transform: [{ translateY: isPressed ? 4 : 0 }],
          },
        ]}
      >
        <View style={styles.contentRow}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text
            style={[
              styles.buttonText,
              {
                color: disabled ? '#9E9E9E' : textColor,
                fontSize: fontSize,
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    marginVertical: 6,
    width: '100%',
  },
  shadowLayer: {
    position: 'absolute',
  },
  buttonSurface: {
    borderWidth: 3.5,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: 10,
  },
  buttonText: {
    fontWeight: '900',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
});
