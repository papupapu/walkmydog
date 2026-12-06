import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type TabBarIconColor = string | number | null | undefined | { toString(): string };

export default function TabLayout() {
  const safeColor = (color: TabBarIconColor): string => {
    if (color === null || color === undefined) return 'var(--color-text-muted)';
    if (typeof color === 'number') return String(color);
    if (typeof color === 'object' && color !== null && 'toString' in color) return color.toString();
    return color;
  };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'var(--color-primary)',
        tabBarInactiveTintColor: 'var(--color-text-muted)',
        tabBarStyle: {
          backgroundColor: 'var(--color-surface)',
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={safeColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="walk"
        options={{
          title: 'Passeggiata',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'paw' : 'paw-outline'} size={24} color={safeColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: 'Programma',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'time' : 'time-outline'} size={24} color={safeColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Storico',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'list' : 'list-outline'} size={24} color={safeColor(color)} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Statistiche',
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? 'bar-chart' : 'bar-chart-outline'} size={24} color={safeColor(color)} />
          ),
        }}
      />
    </Tabs>
  );
}