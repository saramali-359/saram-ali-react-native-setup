import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthNavigator from './src/navigation/AuthNavigator';
import TabNavigator from './src/navigation/TabNavigator';

// Set to 1 for Task 1 (Stack Navigation: Welcome, SignIn, SignUp)
// Set to 2 for Task 2 (Bottom Tab Navigation: Home, Profile, Settings, About)
const ACTIVE_TASK: 1 | 2 = 2;

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        {ACTIVE_TASK === 1 ? <AuthNavigator /> : <TabNavigator />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}