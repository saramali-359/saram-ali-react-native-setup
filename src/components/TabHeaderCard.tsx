import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/colors';

interface TabHeaderCardProps {
  iconName: string;
  screenName: string;
  message: string;
}

const TabHeaderCard: React.FC<TabHeaderCardProps> = ({
  iconName,
  screenName,
  message,
}) => (
  <View style={styles.card}>
    <View style={styles.iconCircle}>
      <Ionicons name={iconName} size={30} color={COLORS.primary} />
    </View>
    <Text style={styles.screenName}>{screenName}</Text>
    <Text style={styles.message}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 3,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: COLORS.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  screenName: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 6,
  },
  message: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});

export default TabHeaderCard;