import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import TopBanner from '../../components/TopBanner';
import LabeledInput from '../../components/LabeledInput';
import ActionButton from '../../components/ActionButton';
import { registerAccount } from '../../data/usersStore';
import { COLORS } from '../../theme/colors';
import type { AuthStackParamList } from '../../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignUp'>;

const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleSignUp = () => {
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert('Missing Details', 'Please complete every field.');
      return;
    }

    const result = registerAccount({ fullName, phone, email, password });

    if (!result.ok) {
      Alert.alert('Email Already Used', result.message);
      return;
    }

    Alert.alert('Success', result.message, [
      { text: 'Go to Log In', onPress: () => navigation.navigate('SignIn') },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeTop} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled">
          <TopBanner
            title="Create Account"
            subtitle="Fill in your details to get started"
            onBack={() => navigation.navigate('Welcome')}
          />

          <View style={styles.card}>
            <LabeledInput
              label="Full Name"
              iconName="person-outline"
              placeholder="Muhammad Saram Ali"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
            />

            <LabeledInput
              label="Phone Number"
              iconName="call-outline"
              placeholder="0300-0000000"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <LabeledInput
              label="Email Address"
              iconName="mail-outline"
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <LabeledInput
              label="Password"
              iconName="lock-closed-outline"
              placeholder="Create a strong password"
              value={password}
              onChangeText={setPassword}
              isPassword
            />

            <ActionButton
              title="Sign Up"
              onPress={handleSignUp}
              style={styles.submitBtn}
            />
          </View>

          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeTop: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  flex: {
    flex: 1,
  },
  body: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  card: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 20,
    marginTop: -28,
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  submitBtn: {
    marginTop: 8,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  footerText: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  footerLink: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});

export default SignUpScreen;