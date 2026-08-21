import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useGameStore } from './src/store/useGameStore';
import { SplashScreen } from './src/screens/SplashScreen';
import { MainMenuScreen } from './src/screens/MainMenuScreen';
import { GameSetupScreen } from './src/screens/GameSetupScreen';
import { ThemeSelectorScreen } from './src/screens/ThemeSelectorScreen';
import { PassAndPlayScreen } from './src/screens/PassAndPlayScreen';
import { DiscussionTimerScreen } from './src/screens/DiscussionTimerScreen';
import { VotingScreen } from './src/screens/VotingScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { HowToPlayModal } from './src/screens/HowToPlayModal';
import { SettingsModal } from './src/screens/SettingsModal';

import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
  const { currentScreen } = useGameStore();
  const [isSplashDone, setIsSplashDone] = useState(false);

  if (!isSplashDone) {
    return (
      <SafeAreaProvider>
        <SplashScreen onFinish={() => setIsSplashDone(true)} />
      </SafeAreaProvider>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'MAIN_MENU':
        return <MainMenuScreen />;
      case 'GAME_SETUP':
        return <GameSetupScreen />;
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
      default:
        return <MainMenuScreen />;
    }
  };

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.appContainer}>
        {renderScreen()}
        <HowToPlayModal />
        <SettingsModal />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: '#FBF8EE',
  },
});
