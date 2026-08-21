import React, { useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { X } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { Player } from '../../types/game';

interface PlayerListProps {
  players: Player[];
  onUpdateName: (id: string, name: string) => void;
  onRemovePlayer: (id: string) => void;
  inputRefs: React.MutableRefObject<{ [key: string]: TextInput | null }>;
  placeholderText: string;
}

const CARD_HEIGHT = 60;
const CARD_GAP = 8;
const ITEM_HEIGHT = CARD_HEIGHT + CARD_GAP;

interface PlayerItemProps {
  item: Player;
  index: number;
  totalPlayers: number;
  onUpdateName: (id: string, name: string) => void;
  onRemovePlayer: (id: string) => void;
  inputRefs: React.MutableRefObject<{ [key: string]: TextInput | null }>;
  placeholderText: string;
}

const PlayerItem: React.FC<PlayerItemProps> = React.memo(({
  item,
  index,
  totalPlayers,
  onUpdateName,
  onRemovePlayer,
  inputRefs,
  placeholderText,
}) => {
  return (
    <View style={styles.playerRow}>
      {/* Number / Avatar Badge */}
      <View style={styles.playerAvatarBadge}>
        <Text style={styles.playerAvatarNumber}>{index + 1}</Text>
      </View>

      {/* Editable Player Name Input */}
      <TextInput
        ref={(ref) => {
          inputRefs.current[item.id] = ref;
        }}
        style={styles.playerInput}
        value={item.name}
        onChangeText={(text: string) => onUpdateName(item.id, text)}
        placeholder={placeholderText}
        placeholderTextColor="#9E9E9E"
        returnKeyType="done"
        underlineColorAndroid="transparent"
      />

      {/* Controls: Delete */}
      <View style={styles.controlsRow}>
        {totalPlayers > 3 && (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onRemovePlayer(item.id)}
            style={styles.deleteIconBtn}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <X size={15} color="#FFFFFF" strokeWidth={3} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
});

export const PlayerList: React.FC<PlayerListProps> = ({
  players,
  onUpdateName,
  onRemovePlayer,
  inputRefs,
  placeholderText,
}) => {
  const totalHeight = players.length * ITEM_HEIGHT;

  return (
    <View style={[styles.container, { minHeight: totalHeight }]}>
      {players.map((item, index) => (
        <PlayerItem
          key={item.id}
          item={item}
          index={index}
          totalPlayers={players.length}
          onUpdateName={onUpdateName}
          onRemovePlayer={onRemovePlayer}
          inputRefs={inputRefs}
          placeholderText={placeholderText}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  playerRow: {
    height: CARD_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 12,
    marginVertical: 4,
  },
  playerAvatarBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.secondaryTealLight,
    borderWidth: 2,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  playerAvatarNumber: {
    fontSize: 14,
    fontWeight: '900',
    color: COLORS.textDark,
  },
  playerInput: {
    flex: 1,
    fontSize: 16.5,
    fontWeight: '900',
    color: COLORS.textDark,
    paddingVertical: 4,
    backgroundColor: 'transparent',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 6,
  },
  deleteIconBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primaryRed,
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  dragHandle: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F5F4EE',
    borderWidth: 1.8,
    borderColor: COLORS.darkBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
