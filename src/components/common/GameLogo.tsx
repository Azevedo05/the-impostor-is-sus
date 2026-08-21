import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Text as SvgText, G } from 'react-native-svg';
import { COLORS } from '../../constants/colors';

interface GameLogoProps {
  width?: number;
  height?: number;
}

export const GameLogo: React.FC<GameLogoProps> = ({
  width = 330,
  height = 260,
}) => {
  return (
    <View style={styles.container}>
      <Svg width={width} height={height} viewBox="0 0 330 260">
        {/* Layer 1: Solid 3D Base & Extrusion (Black Contour + Depth) */}
        {/* Deepest base */}
        <G y={4}>
          <SvgText
            x="165"
            y="42"
            textAnchor="middle"
            fontSize="38"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="5"
            strokeLinejoin="round"
          >
            The
          </SvgText>
          <SvgText
            x="165"
            y="105"
            textAnchor="middle"
            fontSize="62"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="6"
            strokeLinejoin="round"
          >
            Imposter
          </SvgText>
          <SvgText
            x="165"
            y="150"
            textAnchor="middle"
            fontSize="34"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="5"
            strokeLinejoin="round"
          >
            is
          </SvgText>
          <SvgText
            x="165"
            y="236"
            textAnchor="middle"
            fontSize="88"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="7"
            strokeLinejoin="round"
          >
            Sus
          </SvgText>
        </G>

        {/* Mid base for smooth solid 3D connection */}
        <G y={2}>
          <SvgText
            x="165"
            y="42"
            textAnchor="middle"
            fontSize="38"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="4"
            strokeLinejoin="round"
          >
            The
          </SvgText>
          <SvgText
            x="165"
            y="105"
            textAnchor="middle"
            fontSize="62"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="5"
            strokeLinejoin="round"
          >
            Imposter
          </SvgText>
          <SvgText
            x="165"
            y="150"
            textAnchor="middle"
            fontSize="34"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="4"
            strokeLinejoin="round"
          >
            is
          </SvgText>
          <SvgText
            x="165"
            y="236"
            textAnchor="middle"
            fontSize="88"
            fontWeight="900"
            fill={COLORS.darkBorder}
            stroke={COLORS.darkBorder}
            strokeWidth="6"
            strokeLinejoin="round"
          >
            Sus
          </SvgText>
        </G>

        {/* Layer 2: Front Crisp Black Outline */}
        <G>
          <SvgText
            x="165"
            y="42"
            textAnchor="middle"
            fontSize="38"
            fontWeight="900"
            fill="none"
            stroke={COLORS.darkBorder}
            strokeWidth="3.5"
            strokeLinejoin="round"
          >
            The
          </SvgText>
          <SvgText
            x="165"
            y="105"
            textAnchor="middle"
            fontSize="62"
            fontWeight="900"
            fill="none"
            stroke={COLORS.darkBorder}
            strokeWidth="4.5"
            strokeLinejoin="round"
          >
            Imposter
          </SvgText>
          <SvgText
            x="165"
            y="150"
            textAnchor="middle"
            fontSize="34"
            fontWeight="900"
            fill="none"
            stroke={COLORS.darkBorder}
            strokeWidth="3.5"
            strokeLinejoin="round"
          >
            is
          </SvgText>
          <SvgText
            x="165"
            y="236"
            textAnchor="middle"
            fontSize="88"
            fontWeight="900"
            fill="none"
            stroke={COLORS.darkBorder}
            strokeWidth="5"
            strokeLinejoin="round"
          >
            Sus
          </SvgText>
        </G>

        {/* Layer 3: Front Vibrant Yellow Core */}
        <SvgText
          x="165"
          y="42"
          textAnchor="middle"
          fontSize="38"
          fontWeight="900"
          fill={COLORS.accentYellow}
        >
          The
        </SvgText>
        <SvgText
          x="165"
          y="105"
          textAnchor="middle"
          fontSize="62"
          fontWeight="900"
          fill={COLORS.accentYellow}
        >
          Imposter
        </SvgText>
        <SvgText
          x="165"
          y="150"
          textAnchor="middle"
          fontSize="34"
          fontWeight="900"
          fill={COLORS.accentYellow}
        >
          is
        </SvgText>
        <SvgText
          x="165"
          y="236"
          textAnchor="middle"
          fontSize="88"
          fontWeight="900"
          fill={COLORS.accentYellow}
        >
          Sus
        </SvgText>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
});
