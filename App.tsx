import 'react-native-gesture-handler';
import React, { useState, useEffect } from 'react';
import { StyleSheet, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Updates from 'expo-updates';
import { useGameStore } from './src/store/useGameStore';
import { MainMenuScreen } from './src/screens/MainMenuScreen';
import { GameSetupScreen } from './src/screens/GameSetupScreen';
import { ReorderPlayersScreen } from './src/screens/ReorderPlayersScreen';
import { ThemeSelectorScreen } from './src/screens/ThemeSelectorScreen';
import { PassAndPlayScreen } from './src/screens/PassAndPlayScreen';
import { DiscussionTimerScreen } from './src/screens/DiscussionTimerScreen';
import { VotingScreen } from './src/screens/VotingScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { HowToPlayScreen } from './src/screens/HowToPlayScreen';
import { ScreenTransition } from './src/components/common/ScreenTransition';
import { ScoreboardModal } from './src/components/game/ScoreboardModal';
import { UpdateModal } from './src/components/common/UpdateModal';
import { COLORS } from './src/constants/colors';

export default function App() {
  const { currentScreen, language } = useGameStore();
  const [isUpdateModalVisible, setIsUpdateModalVisible] = useState(false);

  useEffect(() => {
    async function checkAppUpdates() {
      if (__DEV__) return;
      try {
        const update = await Updates.checkForUpdateAsync();
        if (update.isAvailable) {
          await Updates.fetchUpdateAsync();
          setIsUpdateModalVisible(true);
        }
      } catch (e) {
        // Offline or connection timeout - continue smoothly
      }
    }

    checkAppUpdates();
  }, []);

  const handleApplyUpdate = async () => {
    setIsUpdateModalVisible(false);
    try {
      await Updates.reloadAsync();
    } catch (e) {
      // fallback
    }
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'MAIN_MENU':
        return <MainMenuScreen />;
      case 'GAME_SETUP':
        return <GameSetupScreen />;
      case 'REORDER_PLAYERS':
        return <ReorderPlayersScreen />;
      case 'THEME_SELECTOR':
        return <ThemeSelectorScreen />;
      case 'PASS_AND_PLAY':
        return <PassAndPlayScreen />;
      case 'DISCUSSION_TIMER':
        return <DiscussionTimerScreen />;
      case 'VOTING':
        return <VotingScreen />;
      case 'RESULTS':
        return <ResultsScreen />;
      case 'SETTINGS':
        return <SettingsScreen />;
      case 'HOW_TO_PLAY':
        return <HowToPlayScreen />;
      default:
        return <MainMenuScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <GestureHandlerRootView style={styles.appContainer}>
        <ScreenTransition screenKey={currentScreen}>
          {renderScreen()}
        </ScreenTransition>
        <ScoreboardModal />
        <UpdateModal
          visible={isUpdateModalVisible}
          onUpdate={handleApplyUpdate}
          onDismiss={() => setIsUpdateModalVisible(false)}
          language={language}
        />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
