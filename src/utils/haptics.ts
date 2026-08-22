import * as Haptics from 'expo-haptics';

/**
 * Haptic feedback utility
 * Independent module without circular dependencies to useGameStore.
 */

let hapticsEnabledState = true;

export const setHapticsEnabled = (enabled: boolean) => {
  hapticsEnabledState = enabled;
};

export const isHapticsEnabled = (): boolean => {
  return hapticsEnabledState;
};

/**
 * Triggered on primary action buttons (Play, Continue, Pass, Confirm, Done)
 */
export const triggerPrimaryButtonHaptic = async () => {
  if (!hapticsEnabledState) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {}
};

/**
 * Triggered when holding to reveal secret word
 */
export const triggerCardRevealHaptic = async () => {
  if (!hapticsEnabledState) return;
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch {}
};

/**
 * Triggered when discussion timer reaches 0
 */
export const triggerTimerFinishedHaptic = async () => {
  if (!hapticsEnabledState) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
  } catch {}
};

/**
 * Triggered on game over / winner reveal
 */
export const triggerVictoryHaptic = async () => {
  if (!hapticsEnabledState) return;
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch {}
};
