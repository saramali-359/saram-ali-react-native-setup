import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export interface User {
  fullName: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
}

interface SignUpScreenProps {
  onSignUp: (user: User) => void;
  onSwitchToLogin: () => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onSignUp,
  onSwitchToLogin,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Validation Error', 'Please enter Full Name, Email, and Password.');
      return;
    }

    onSignUp({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      dob: dob.trim(),
      phone: phone.trim(),
      password,
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={onSwitchToLogin} style={styles.backButton}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <View style={styles.form}>
        <CustomInput
          label="Full Name"
          placeholder="Lois Becket"
          value={fullName}
          onChangeText={setFullName}
        />

        <CustomInput
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <CustomInput
          label="Birth of date"
          placeholder="18/03/2024"
          value={dob}
          onChangeText={setDob}
          rightIcon="📅"
        />

        <CustomInput
          label="Phone Number"
          placeholder="(454) 726-0592"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          leftPrefix="🏴󠁧󠁢󠁥󠁮󠁧󠁿 ▾"
        />

        <CustomInput
          label="Set Password"
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <View style={styles.buttonSpacing}>
          <CustomButton title="Register" onPress={handleRegister} />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={onSwitchToLogin}>
          <Text style={styles.footerLink}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 32,
  },
  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backArrow: {
    fontSize: 22,
    color: '#111827',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 24,
  },
  form: {
    flex: 1,
  },
  buttonSpacing: {
    marginTop: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 13,
    color: '#6B7280',
  },
  footerLink: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
  },
});

export default SignUpScreen;