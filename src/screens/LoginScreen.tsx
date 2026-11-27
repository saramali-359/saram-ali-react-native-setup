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

interface LoginScreenProps {
  onLogin: (email: string, password: string) => void;
  onSwitchToSignUp: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  onSwitchToSignUp,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginPress = () => {
    onLogin(email.trim().toLowerCase(), password);
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.logoRow}>
        <View style={styles.logoBadge}>
          <Text style={styles.logoIcon}>🛡️</Text>
        </View>
        <Text style={styles.logoText}>Logoipsum</Text>
      </View>

      <Text style={styles.title}>{'Sign in to your\nAccount'}</Text>
      <Text style={styles.subtitle}>
        Enter your email and password to log in
      </Text>

      <View style={styles.form}>
        <CustomInput
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <CustomInput
          label="Password"
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <TouchableOpacity
          style={styles.forgotContainer}
          onPress={() => Alert.alert('Forgot Password', 'Password reset requested.')}
        >
          <Text style={styles.forgotText}>Forgot Password ?</Text>
        </TouchableOpacity>

        <CustomButton title="Log In" onPress={handleLoginPress} />

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.orText}>Or</Text>
          <View style={styles.line} />
        </View>

        <CustomButton
          title="Continue with Google"
          variant="social"
          iconText="G"
          iconColor="#DB4437"
          onPress={() => Alert.alert('Google Login', 'Google button pressed')}
        />

        <CustomButton
          title="Continue with Facebook"
          variant="social"
          iconText="f"
          iconColor="#1877F2"
          onPress={() => Alert.alert('Facebook Login', 'Facebook button pressed')}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={onSwitchToSignUp}>
          <Text style={styles.footerLink}>Sign Up</Text>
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
    paddingTop: 28,
    paddingBottom: 32,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoBadge: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoIcon: {
    fontSize: 14,
  },
  logoText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 38,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 24,
  },
  form: {
    flex: 1,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: -6,
    marginBottom: 20,
  },
  forgotText: {
    fontSize: 13,
    color: '#2563EB',
    fontWeight: '600',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  orText: {
    marginHorizontal: 12,
    fontSize: 12,
    color: '#6B7280',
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

export default LoginScreen;