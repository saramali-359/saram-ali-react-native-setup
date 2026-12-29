import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ActionButton from '../../components/ActionButton';
import { COLORS } from '../../theme/colors';
import type { AuthStackParamList } from '../../navigation/AuthNavigator';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const FEATURES = [
  { icon: 'shield-checkmark-outline', text: 'Secure account sign-in' },
  { icon: 'flash-outline', text: 'Clean component-driven design' },
  { icon: 'layers-outline', text: 'Smooth screen navigation' },
];

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.topSection}>
        <View style={styles.brandRow}>
          <View style={styles.logoBox}>
            <Ionicons name="layers" size={24} color={COLORS.surface} />
          </View>
          <Text style={styles.brandName}>FlowMate</Text>
        </View>

        <View style={styles.accentBar} />

        <Text style={styles.headline}>
          Organize your day.{'\n'}Move faster.
        </Text>
        <Text style={styles.description}>
          Sign in to manage your workspace or create a free account in seconds.
        </Text>

        <View style={styles.featureCard}>
          {FEATURES.map(item => (
            <View key={item.text} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={item.icon} size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.featureText}>{item.text}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomActions}>
        <ActionButton
          title="Log In"
          onPress={() => navigation.navigate('SignIn')}
          style={styles.gapBottom}
        />
        <ActionButton
          title="Sign Up"
          variant="outline"
          onPress={() => navigation.navigate('SignUp')}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  topSection: {
    marginTop: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.navy,
  },
  accentBar: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.accent,
    marginBottom: 16,
  },
  headline: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.navy,
    lineHeight: 40,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: COLORS.textMuted,
    lineHeight: 22,
    marginBottom: 26,
  },
  featureCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 7,
  },
  featureIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textDark,
  },
  bottomActions: {
    marginBottom: 12,
  },
  gapBottom: {
    marginBottom: 12,
  },
});

export default WelcomeScreen;