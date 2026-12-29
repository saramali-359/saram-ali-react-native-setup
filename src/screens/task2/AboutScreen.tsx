import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import TabHeaderCard from '../../components/TabHeaderCard';
import { COLORS } from '../../theme/colors';

const AboutScreen: React.FC = () => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <TabHeaderCard
      iconName="information-circle"
      screenName="About Screen"
      message="Welcome to About Screen"
    />

    <View style={styles.card}>
      <Text style={styles.heading}>FlowMate App — v1.0.0</Text>
      <Text style={styles.body}>
        Built with React Native and React Navigation for UMT Mobile Application
        Development Assignment 3.
      </Text>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Developed by Muhammad Saram Ali</Text>
      </View>
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 100 },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  heading: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 8,
  },
  body: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 21,
    marginBottom: 14,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  badgeText: { fontSize: 12, fontWeight: '700', color: COLORS.primaryDark },
});

export default AboutScreen;