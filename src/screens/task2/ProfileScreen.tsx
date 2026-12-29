import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import TabHeaderCard from '../../components/TabHeaderCard';
import { COLORS } from '../../theme/colors';

const DETAILS = [
  { label: 'Name', value: 'Muhammad Saram Ali' },
  { label: 'Program', value: 'BS Computer Science — UMT' },
  { label: 'Course', value: 'Mobile Application Development' },
];

const ProfileScreen: React.FC = () => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <TabHeaderCard
      iconName="person"
      screenName="Profile Screen"
      message="Welcome to Profile Screen"
    />

    <View style={styles.infoCard}>
      {DETAILS.map((row, idx) => (
        <View
          key={row.label}
          style={[styles.row, idx === DETAILS.length - 1 && styles.lastRow]}>
          <Text style={styles.label}>{row.label}</Text>
          <Text style={styles.value}>{row.value}</Text>
        </View>
      ))}
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 100 },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  row: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  lastRow: { borderBottomWidth: 0 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textDark,
    marginTop: 3,
  },
});

export default ProfileScreen;