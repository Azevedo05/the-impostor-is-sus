import React, { useCallback, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  type SharedValue,
} from 'react-native-reanimated';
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

const CARD_HEIGHT = 60;
const CARD_GAP = 8;
const ITEM_HEIGHT = CARD_HEIGHT + CARD_GAP;

const SPRING_CONFIG = {
  damping: 22,
  stiffness: 260,
  mass: 0.9,
};

interface DraggableItemProps {
  item: Player;
  index: number;
  totalPlayers: number;
  positions: SharedValue<{ [id: string]: number }>;
  draggingId: SharedValue<string | null>;
  dragY: SharedValue<number>;
  onUpdateName: (id: string, name: string) => void;
  onRemovePlayer: (id: string) => void;
  onDragEnd: (fromIndex: number, toIndex: number) => void;
  inputRefs: React.MutableRefObject<{ [key: string]: TextInput | null }>;
  placeholderText: string;
}

const DraggableItem: React.FC<DraggableItemProps> = React.memo(({
  item,
  index,
  totalPlayers,
  positions,
  draggingId,
  dragY,
  onUpdateName,
  onRemovePlayer,
  onDragEnd,
  inputRefs,
  placeholderText,
}) => {
  // Min & max bounds so the user cannot drag beyond the list boundaries (Zero overdrag)
  const minDragBound = -index * ITEM_HEIGHT;
  const maxDragBound = (totalPlayers - 1 - index) * ITEM_HEIGHT;

  const panGesture = Gesture.Pan()
    .onStart(() => {
      'worklet';
      draggingId.value = item.id;
      dragY.value = 0;
    })
    .onUpdate((event) => {
      'worklet';
      // Strictly clamp translation to list bounds (no overdrag)
      const clampedY = Math.min(Math.max(minDragBound, event.translationY), maxDragBound);
      dragY.value = clampedY;

      const currentSlot = positions.value[item.id] ?? index;
      const targetSlot = Math.min(
        Math.max(0, Math.round((index * ITEM_HEIGHT + clampedY) / ITEM_HEIGHT)),
        totalPlayers - 1
      );

      if (targetSlot !== currentSlot) {
        const updated = { ...positions.value };
        for (const id in updated) {
          if (updated[id] === targetSlot) {
            updated[id] = currentSlot;
            break;
          }
        }
        updated[item.id] = targetSlot;
        positions.value = updated;
      }
    })
    .onEnd(() => {
      'worklet';
      const finalSlot = positions.value[item.id] ?? index;
      draggingId.value = null;
      dragY.value = 0;

      if (finalSlot !== index) {
        runOnJS(onDragEnd)(index, finalSlot);
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    const isDragging = draggingId.value === item.id;
    const currentSlot = positions.value[item.id] ?? index;
    const slotOffset = (currentSlot - index) * ITEM_HEIGHT;

    return {
      transform: [
        {
          // When dragging, follow finger directly without double-counting slotOffset
          translateY: isDragging
            ? dragY.value
            : withSpring(slotOffset, SPRING_CONFIG),
        },
        {
          scale: isDragging ? withSpring(1.035, SPRING_CONFIG) : withSpring(1, SPRING_CONFIG),
        },
      ],
      zIndex: isDragging ? 100 : 1,
      elevation: isDragging ? 8 : 2,
      shadowOpacity: isDragging ? 0.25 : 0.08,
    };
  });

  return (
    <Animated.View style={[styles.playerRow, animatedStyle]}>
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

        {/* Drag Handle with Gesture */}
        <GestureDetector gesture={panGesture}>
          <View style={styles.dragHandle}>
            <GripVertical
              size={20}
              color={COLORS.textDark}
              strokeWidth={2.6}
            />
          </View>
        </GestureDetector>
      </View>
    </Animated.View>
  );
});

export const DraggablePlayerList: React.FC<DraggablePlayerListProps> = ({
  players,
  onUpdateName,
  onRemovePlayer,
  onSetPlayers,
  inputRefs,
  placeholderText,
}) => {
  const positions = useSharedValue<{ [id: string]: number }>({});
  const draggingId = useSharedValue<string | null>(null);
  const dragY = useSharedValue(0);

  // Sync positions map whenever the players list updates
  useEffect(() => {
    const pos: { [id: string]: number } = {};
    players.forEach((p, idx) => {
      pos[p.id] = idx;
    });
    positions.value = pos;
  }, [players]);

  const handleDragEnd = useCallback(
    (fromIndex: number, toIndex: number) => {
      const updated = [...players];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      onSetPlayers(updated);
    },
    [players, onSetPlayers]
  );

  return (
    <View style={styles.container}>
      {players.map((item, index) => (
        <DraggableItem
          key={item.id}
          item={item}
          index={index}
          totalPlayers={players.length}
          positions={positions}
          draggingId={draggingId}
          dragY={dragY}
          onUpdateName={onUpdateName}
          onRemovePlayer={onRemovePlayer}
          onDragEnd={handleDragEnd}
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
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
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
