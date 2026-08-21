import * as Haptics from 'expo-haptics';
import { useGameStore } from '../store/useGameStore';

/**
 * Haptic feedback utility
 * Only triggers if hapticsEnabled is true in game settings.
 */

const isHapticsEnabled = (): boolean => {
  try {
    return useGameStore.getState().settings.hapticsEnabled ?? true;
  } catch {
    return true;
  }
};

/**
 * Triggered on primary action buttons (Play, Continue, Pass, Confirm, Done)
 */
export const triggerPrimaryButtonHaptic = async () => {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
};

/**
 * Triggered when holding to reveal secret word
 */
export const triggerCardRevealHaptic = async () => {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch {}
};

/**
 * Triggered when discussion timer reaches 0
 */
export const triggerTimerFinishedHaptic = async () => {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch {}
};

/**
 * Triggered on game over / winner reveal
 */
export const triggerVictoryHaptic = async () => {
  if (!isHapticsEnabled()) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {}
};
