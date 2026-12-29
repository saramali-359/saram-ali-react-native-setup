import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../theme/colors';

interface TopBannerProps {
  title: string;
  subtitle: string;
  onBack: () => void;
}

const TopBanner: React.FC<TopBannerProps> = ({ title, subtitle, onBack }) => (
  <View style={styles.banner}>
    <TouchableOpacity onPress={onBack} style={styles.backBtn}>
      <Ionicons name="arrow-back" size={22} color={COLORS.surface} />
    </TouchableOpacity>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>{subtitle}</Text>
  </View>
);

const styles = StyleSheet.create({
  banner: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 52,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.surface,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.primarySoft,
  },
});

export default TopBanner;