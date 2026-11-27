import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Alert } from 'react-native';
import SignUpScreen, { User } from './src/screens/SignUpScreen';
import LoginScreen from './src/screens/LoginScreen';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<'signup' | 'login'>('signup');
  const [users, setUsers] = useState<User[]>([]);

  const handleSignUp = (newUser: User) => {
    setUsers(prevUsers => [...prevUsers, newUser]);
    setCurrentScreen('login');
  };

  const handleLogin = (email: string, password: string) => {
    const matchedUser = users.find(
      user => user.email === email && user.password === password
    );

    if (matchedUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {currentScreen === 'signup' ? (
        <SignUpScreen
          onSignUp={handleSignUp}
          onSwitchToLogin={() => setCurrentScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={handleLogin}
          onSwitchToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;