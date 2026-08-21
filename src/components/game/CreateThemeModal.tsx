import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { Palette, X, Plus, Trash2, Check, Sparkles } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { useGameStore } from '../../store/useGameStore';
import { t } from '../../i18n';
import { BouncyButton } from '../common/BouncyButton';
import { Category, WordItem } from '../../types/game';

const THEME_COLORS = [
  '#FFD166', // Yellow
  '#06D6A0', // Teal
  '#EF476F', // Pink
  '#118AB2', // Ocean Blue
  '#9B5DE5', // Purple
  '#F15BB5', // Magenta
  '#00BBF9', // Sky Blue
  '#8AC926', // Lime Green
];

export const CreateThemeModal: React.FC = () => {
  const {
    isCreateThemeOpen,
    setCreateThemeOpen,
    language,
    addCustomCategory,
  } = useGameStore();

  const [themeName, setThemeName] = useState('');
  const [selectedColor, setSelectedColor] = useState(THEME_COLORS[0]);
  const [words, setWords] = useState<Array<{ word: string; clue: string }>>([
    { word: '', clue: '' },
    { word: '', clue: '' },
    { word: '', clue: '' },
  ]);

  const handleAddWordField = () => {
    setWords([...words, { word: '', clue: '' }]);
  };

  const handleRemoveWordField = (index: number) => {
    if (words.length <= 3) return;
    const newWords = [...words];
    newWords.splice(index, 1);
    setWords(newWords);
  };

  const handleWordChange = (index: number, field: 'word' | 'clue', value: string) => {
    const newWords = [...words];
    newWords[index][field] = value;
    setWords(newWords);
  };

  const handleSave = () => {
    const trimmedName = themeName.trim();
    if (!trimmedName) {
      Alert.alert('Erro', t(language, 'fillThemeNameError'));
      return;
    }

    const validWords = words
      .map((w) => ({
        word: w.word.trim(),
        clue: w.clue.trim() || trimmedName, // If clue is omitted, fallback to category name
      }))
      .filter((w) => w.word.length > 0);

    if (validWords.length < 3) {
      Alert.alert('Erro', t(language, 'minWordsRequired'));
      return;
    }

    const wordItems: WordItem[] = validWords.map((w, idx) => ({
      id: `w_${Date.now()}_${idx}`,
      pt: { word: w.word, clue: w.clue },
      en: { word: w.word, clue: w.clue },
    }));

    const newCategory: Category = {
      id: `custom_${Date.now()}`,
      color: selectedColor,
      iconName: 'Sparkles',
      isCustom: true,
      pt: { name: trimmedName },
      en: { name: trimmedName },
      words: wordItems,
    };

    addCustomCategory(newCategory);
    setCreateThemeOpen(false);

    // Reset fields
    setThemeName('');
    setSelectedColor(THEME_COLORS[0]);
    setWords([
      { word: '', clue: '' },
      { word: '', clue: '' },
      { word: '', clue: '' },
    ]);
  };

  return (
    <Modal
      visible={isCreateThemeOpen}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setCreateThemeOpen(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <View style={styles.headerTitleGroup}>
              <View style={[styles.iconCircle, { backgroundColor: selectedColor }]}>
                <Sparkles size={22} color={COLORS.textDark} strokeWidth={2.8} />
              </View>
              <Text style={styles.modalTitle}>{t(language, 'customThemesTitle')}</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => setCreateThemeOpen(false)}
              style={styles.closeBtn}
            >
              <X size={22} color={COLORS.textDark} strokeWidth={3} />
            </TouchableOpacity>
          </View>

          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Theme Name Input */}
            <Text style={styles.sectionLabel}>{t(language, 'themeNamePlaceholder')}</Text>
            <TextInput
              style={styles.textInput}
              value={themeName}
              onChangeText={setThemeName}
              placeholder="Ex: Grupo de Amigos, Séries..."
              placeholderTextColor="#A09E96"
            />

            {/* Color Palette Picker */}
            <Text style={styles.sectionLabel}>Cor do Cartão</Text>
            <View style={styles.colorPaletteRow}>
              {THEME_COLORS.map((color) => (
                <TouchableOpacity
                  key={color}
                  activeOpacity={0.8}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: color },
                    selectedColor === color && styles.colorCircleSelected,
                  ]}
                >
                  {selectedColor === color && (
                    <Check size={16} color="#000000" strokeWidth={3.5} />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Words Section */}
            <View style={styles.wordsHeaderRow}>
              <Text style={styles.sectionLabel}>
                {t(language, 'wordsSectionTitle')} (Mínimo 3)
              </Text>
            </View>

            {words.map((item, index) => (
              <View key={index} style={styles.wordRowCard}>
                <View style={styles.wordIndexBadge}>
                  <Text style={styles.wordIndexText}>{index + 1}</Text>
                </View>

                <View style={styles.wordInputsColumn}>
                  <TextInput
                    style={styles.wordInput}
                    value={item.word}
                    onChangeText={(val) => handleWordChange(index, 'word', val)}
                    placeholder={t(language, 'wordPlaceholder')}
                    placeholderTextColor="#A09E96"
                  />
                  <TextInput
                    style={styles.clueInput}
                    value={item.clue}
                    onChangeText={(val) => handleWordChange(index, 'clue', val)}
                    placeholder={t(language, 'cluePlaceholder')}
                    placeholderTextColor="#A09E96"
                  />
                </View>

                {words.length > 3 && (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => handleRemoveWordField(index)}
                    style={styles.deleteWordBtn}
                  >
                    <Trash2 size={18} color={COLORS.primaryRed} strokeWidth={2.4} />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            {/* Add More Words Button */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleAddWordField}
              style={styles.addWordBtn}
            >
              <Plus size={18} color={COLORS.textDark} strokeWidth={2.8} />
              <Text style={styles.addWordBtnText}>
                {t(language, 'addWordBtn')}
              </Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Footer Save Button */}
          <View style={styles.footer}>
            <BouncyButton
              title={t(language, 'save')}
              size="normal"
              bgColor={COLORS.secondaryTeal}
              textColor={COLORS.textDark}
              onPress={handleSave}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  modalContainer: {
    width: '100%',
    maxHeight: '90%',
    backgroundColor: COLORS.background,
    borderRadius: 26,
    borderWidth: 3.5,
    borderColor: COLORS.darkBorder,
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottomWidth: 2,
    borderBottomColor: '#ECEAE2',
  },
  headerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  closeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingVertical: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textDark,
    marginTop: 10,
    marginBottom: 6,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  colorPaletteRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 4,
  },
  colorCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorCircleSelected: {
    borderWidth: 3.5,
    borderColor: '#000000',
  },
  wordsHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  wordRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2.4,
    borderColor: COLORS.darkBorder,
    padding: 10,
    marginVertical: 4,
  },
  wordIndexBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F5F4EE',
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  wordIndexText: {
    fontSize: 13,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  wordInputsColumn: {
    flex: 1,
    gap: 6,
  },
  wordInput: {
    backgroundColor: '#FAF9F4',
    borderRadius: 12,
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.textDark,
  },
  clueInput: {
    backgroundColor: '#FAF9F4',
    borderRadius: 12,
    borderWidth: 1.8,
    borderColor: '#D8D5CA',
    paddingHorizontal: 12,
    paddingVertical: 4,
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  deleteWordBtn: {
    padding: 8,
    marginLeft: 4,
  },
  addWordBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2.2,
    borderColor: COLORS.darkBorder,
    paddingVertical: 10,
    marginTop: 8,
    gap: 6,
  },
  addWordBtnText: {
    fontSize: 14.5,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  footer: {
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#ECEAE2',
  },
});
