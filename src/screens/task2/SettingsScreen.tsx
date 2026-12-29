import React, { useState } from 'react';
import { View, Text, Switch, ScrollView, StyleSheet } from 'react-native';
import TabHeaderCard from '../../components/TabHeaderCard';
import { COLORS } from '../../theme/colors';

const SettingsScreen: React.FC = () => {
  const [notifications, setNotifications] = useState<boolean>(true);
  const [biometrics, setBiometrics] = useState<boolean>(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TabHeaderCard
        iconName="settings"
        screenName="Settings Screen"
        message="Welcome to Settings Screen"
      />

      <View style={styles.panel}>
        <View style={styles.row}>
          <Text style={styles.optionText}>Push Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={COLORS.surface}
          />
        </View>
        <View style={[styles.row, styles.lastRow]}>
          <Text style={styles.optionText}>Quick Biometric Unlock</Text>
          <Switch
            value={biometrics}
            onValueChange={setBiometrics}
            trackColor={{ false: COLORS.border, true: COLORS.primary }}
            thumbColor={COLORS.surface}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 100 },
  panel: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  lastRow: { borderBottomWidth: 0 },
  optionText: { fontSize: 15, fontWeight: '600', color: COLORS.textDark },
});

export default SettingsScreen;