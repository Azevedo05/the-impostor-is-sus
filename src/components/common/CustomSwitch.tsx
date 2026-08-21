import React from 'react';
import { TouchableOpacity, StyleSheet, View, Animated } from 'react-native';
import { COLORS } from '../../constants/colors';

interface CustomSwitchProps {
  value: boolean;
  onValueChange: (val: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  value,
  onValueChange,
  activeColor = COLORS.secondaryTeal,
  inactiveColor = '#FFFFFF',
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onValueChange(!value)}
      style={[
        styles.track,
        {
          backgroundColor: value ? activeColor : inactiveColor,
        },
      ]}
    >
      <View
        style={[
          styles.thumb,
          {
            alignSelf: value ? 'flex-end' : 'flex-start',
            backgroundColor: '#FFFFFF',
          },
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  track: {
    width: 62,
    height: 34,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  thumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
  },
});
