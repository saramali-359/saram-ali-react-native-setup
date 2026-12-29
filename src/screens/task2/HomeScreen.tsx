import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import TabHeaderCard from '../../components/TabHeaderCard';
import { COLORS } from '../../theme/colors';

const STATS = [
  { label: 'Active Tasks', value: '4' },
  { label: 'Completed', value: '12' },
];

const HomeScreen: React.FC = () => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <TabHeaderCard
      iconName="home"
      screenName="Home Screen"
      message="Welcome to Home Screen"
    />

    <View style={styles.statsRow}>
      {STATS.map(item => (
        <View key={item.label} style={styles.statBox}>
          <Text style={styles.statValue}>{item.value}</Text>
          <Text style={styles.statLabel}>{item.label}</Text>
        </View>
      ))}
    </View>
  </ScrollView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 100 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between' },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 18,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statValue: { fontSize: 26, fontWeight: '800', color: COLORS.primary },
  statLabel: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
});

export default HomeScreen;