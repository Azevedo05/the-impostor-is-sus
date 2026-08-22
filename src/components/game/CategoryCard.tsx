import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Check,
  PawPrint,
  Utensils,
  MapPin,
  Briefcase,
  Car,
  Trophy,
  Flame,
  Film,
  Smartphone,
  Sun,
  Gamepad2,
  Music,
  Globe,
  Flag,
  ShoppingBag,
  Sparkles,
  Star,
  Tv,
} from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { Category, Language } from '../../types/game';

interface CategoryCardProps {
  category: Category;
  isSelected: boolean;
  language: Language;
  onPress: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = React.memo(({
  category,
  isSelected,
  language,
  onPress,
}) => {
  const getIcon = () => {
    switch (category.id) {
      case 'celebrities':
        return <Star size={36} color="#000000" strokeWidth={2.6} />;
      case 'animals':
        return <PawPrint size={36} color="#000000" strokeWidth={2.6} />;
      case 'food':
        return <Utensils size={36} color="#000000" strokeWidth={2.6} />;
      case 'locations':
        return <MapPin size={36} color="#000000" strokeWidth={2.6} />;
      case 'countries':
        return <Globe size={36} color="#000000" strokeWidth={2.6} />;
      case 'portugal':
        return <Flag size={36} color="#000000" strokeWidth={2.6} />;
      case 'brands':
        return <ShoppingBag size={36} color="#000000" strokeWidth={2.6} />;
      case 'gaming':
        return <Gamepad2 size={36} color="#000000" strokeWidth={2.6} />;
      case 'anime':
        return <Tv size={36} color="#000000" strokeWidth={2.6} />;
      case 'professions':
        return <Briefcase size={36} color="#000000" strokeWidth={2.6} />;
      case 'transportation':
        return <Car size={36} color="#000000" strokeWidth={2.6} />;
      case 'sports':
        return <Trophy size={36} color="#000000" strokeWidth={2.6} />;
      case 'myths':
        return <Flame size={36} color="#000000" strokeWidth={2.6} />;
      case 'pop_culture':
        return <Film size={36} color="#000000" strokeWidth={2.6} />;
      case 'everyday_objects':
        return <Smartphone size={36} color="#000000" strokeWidth={2.6} />;
      case 'nature':
        return <Sun size={36} color="#000000" strokeWidth={2.6} />;
      case 'music':
        return <Music size={36} color="#000000" strokeWidth={2.6} />;
      default:
        return <Sparkles size={36} color="#000000" strokeWidth={2.6} />;
    }
  };

  const name = language === 'pt-PT' ? category.pt.name : category.en.name;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.card,
        { backgroundColor: category.color },
        isSelected ? styles.cardSelected : styles.cardUnselected,
      ]}
    >
      {/* Top Right Checkmark Badge */}
      <View
        style={[
          styles.checkBadge,
          isSelected ? styles.checkBadgeSelected : styles.checkBadgeUnselected,
        ]}
      >
        {isSelected && <Check size={14} color="#FFFFFF" strokeWidth={3.5} />}
      </View>

      {/* Center Illustrated Icon */}
      <View style={styles.iconContainer}>{getIcon()}</View>

      {/* Label Box at Bottom */}
      <View
        style={[
          styles.labelContainer,
          isSelected ? styles.labelContainerSelected : styles.labelContainerUnselected,
        ]}
      >
        <Text style={styles.labelText} numberOfLines={2}>
          {name}
        </Text>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 22,
    borderWidth: 3,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: 8,
    height: 135,
    marginVertical: 4,
    position: 'relative',
  },
  cardUnselected: {
    opacity: 0.7,
  },
  cardSelected: {
    opacity: 1,
  },
  checkBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  checkBadgeSelected: {
    backgroundColor: '#000000',
    borderWidth: 0,
  },
  checkBadgeUnselected: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    borderWidth: 2,
    borderColor: 'rgba(0, 0, 0, 0.2)',
  },
  iconContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  labelContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    paddingVertical: 5,
    paddingHorizontal: 6,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 34,
  },
  labelContainerUnselected: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
  },
  labelContainerSelected: {
    backgroundColor: '#FFFFFF',
  },
  labelText: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.textDark,
    textAlign: 'center',
  },
});
