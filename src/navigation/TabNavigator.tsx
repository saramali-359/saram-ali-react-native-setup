import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/task2/HomeScreen';
import ProfileScreen from '../screens/task2/ProfileScreen';
import SettingsScreen from '../screens/task2/SettingsScreen';
import AboutScreen from '../screens/task2/AboutScreen';
import { COLORS } from '../theme/colors';

export type MainTabParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
  About: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<
  keyof MainTabParamList,
  { active: string; inactive: string }
> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
  About: {
    active: 'information-circle',
    inactive: 'information-circle-outline',
  },
};

const TabNavigator: React.FC = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerTitleAlign: 'center',
      headerStyle: { backgroundColor: COLORS.surface },
      headerTintColor: COLORS.navy,
      headerTitleStyle: { fontWeight: '800' },
      tabBarActiveTintColor: COLORS.accent,
      tabBarInactiveTintColor: COLORS.tabInactive,
      tabBarStyle: {
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: 14,
        height: 66,
        borderRadius: 20,
        backgroundColor: COLORS.navy,
        borderTopWidth: 0,
        paddingTop: 8,
        paddingBottom: 8,
        elevation: 8,
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
      },
      tabBarLabelStyle: {
        fontSize: 11,
        fontWeight: '700',
      },
      tabBarIcon: ({ focused, color }) => {
        const iconName = focused
          ? ICONS[route.name].active
          : ICONS[route.name].inactive;
        return (
          <Ionicons name={iconName} size={focused ? 26 : 22} color={color} />
        );
      },
    })}>
    <Tab.Screen
      name="Home"
      component={HomeScreen}
      options={{ title: 'Home' }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: 'Profile' }}
    />
    <Tab.Screen
      name="Settings"
      component={SettingsScreen}
      options={{ title: 'Settings' }}
    />
    <Tab.Screen
      name="About"
      component={AboutScreen}
      options={{ title: 'About' }}
    />
  </Tab.Navigator>
);

export default TabNavigator;