import React from 'react';
import { Tabs, Redirect } from 'expo-router';
import { Home, Clock, User } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import { colors } from '@/constants/theme';
import { useAuthStore } from '@/stores/authStore';

export default function TabsLayout() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isHydrated = useAuthStore((state) => state.isHydrated);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  if (isHydrated && !isAuthenticated) {
    return <Redirect href="/login" />;
  }

  const activeColor = colors.accent;
  const inactiveColor = isDark ? 'rgba(255,255,255,0.4)' : colors['text-secondary'];
  const backgroundColor = isDark ? colors['dark-surface'] : colors.surface;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: {
          backgroundColor,
          borderTopColor: isDark ? 'rgba(255,255,255,0.1)' : colors.border,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontFamily: 'Manrope_500Medium',
          fontSize: 12,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color, size }) => <Clock color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
