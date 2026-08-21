import React, { useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Sortable from 'react-native-sortables';
import { X, GripVertical } from 'lucide-react-native';
import { COLORS } from '../../constants/colors';
import { Player } from '../../types/game';

interface DraggablePlayerListProps {
  players: Player[];
  onUpdateName: (id: string, name: string) => void;
  onRemovePlayer: (id: string) => void;
  onSetPlayers: (players: Player[]) => void;
  inputRefs: React.MutableRefObject<{ [key: string]: TextInput | null }>;
  placeholderText: string;
}

export const DraggablePlayerList: React.FC<DraggablePlayerListProps> = ({
  players,
  onUpdateName,
  onRemovePlayer,
  onSetPlayers,
  inputRefs,
  placeholderText,
}) => {
  const handleDragEnd = useCallback(
    ({ data }: { data: Player[] }) => {
      onSetPlayers(data);
    },
    [onSetPlayers]
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Player; index: number }) => {
      return (
        <View key={item.id} style={styles.playerRow}>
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
            selectTextOnFocus={true}
            returnKeyType="done"
            underlineColorAndroid="transparent"
          />

          {/* Controls: Delete + Drag Handle */}
          <View style={styles.controlsRow}>
            {players.length > 3 && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => onRemovePlayer(item.id)}
                style={styles.deleteIconBtn}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              >
                <X size={15} color="#FFFFFF" strokeWidth={3} />
              </TouchableOpacity>
            )}

            {/* Drag Handle */}
            <Sortable.Handle style={styles.dragHandle}>
              <GripVertical
                size={20}
                color={COLORS.textDark}
                strokeWidth={2.6}
              />
            </Sortable.Handle>
          </View>
        </View>
      );
    },
    [players.length, onUpdateName, onRemovePlayer, placeholderText]
  );

  return (
    <View style={styles.container}>
      <Sortable.Grid
        data={players}
        columns={1}
        rowGap={8}
        customHandle
        overDrag="none"
        activeItemScale={1.04}
        activeItemShadowOpacity={0.3}
        inactiveItemOpacity={1}
        inactiveItemScale={1}
        keyExtractor={(item) => item.id}
        onDragEnd={handleDragEnd}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
  },
  playerRow: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 2.6,
    borderColor: COLORS.darkBorder,
    paddingHorizontal: 12,
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
    elevation: 2,
    overflow: 'hidden',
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
