import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isSmallScreen = width < 768;
  const isMediumScreen = width >= 768 && width < 1024;
  
  const tabBarHeight = isSmallScreen ? 75 : isMediumScreen ? 80 : 85;
  const iconSize = isSmallScreen ? 24 : isMediumScreen ? 26 : 28;
  const labelFontSize = isSmallScreen ? 12 : isMediumScreen ? 13 : 14;
  
  // Ensure minimum bottom padding for web and devices without safe area
  const bottomPadding = Math.max(insets.bottom, 12);
  const totalTabBarHeight = tabBarHeight + bottomPadding;
  
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#4f7f8c',
        tabBarInactiveTintColor: '#6b7680',
        tabBarStyle: {
          backgroundColor: '#0a0a0a',
          borderTopColor: '#2b2f33',
          borderTopWidth: 1,
          paddingTop: 6,
          paddingBottom: bottomPadding,
          height: totalTabBarHeight,
        },
        tabBarLabelStyle: {
          fontSize: labelFontSize,
          fontWeight: '500',
          marginTop: 0,
        },
        tabBarIconStyle: {
          marginTop: 0,
        },
        headerStyle: {
          backgroundColor: '#0a0a0a',
        },
        headerTintColor: '#4f7f8c',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="advisor"
        options={{
          title: 'Advisor',
          tabBarLabel: 'Advisor',
          tabBarIcon: ({ color }) => (
            <Ionicons name="chatbubbles-outline" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarLabel: 'Goals',
          tabBarIcon: ({ color }) => (
            <Ionicons name="trophy-outline" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="analysis"
        options={{
          title: 'Analysis',
          tabBarLabel: 'Analysis',
          tabBarIcon: ({ color }) => (
            <Ionicons name="pie-chart-outline" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarLabel: 'Community',
          tabBarIcon: ({ color }) => (
            <Ionicons name="people-outline" size={iconSize} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarLabel: 'Settings',
          tabBarIcon: ({ color }) => (
            <Ionicons name="cog-outline" size={iconSize} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}