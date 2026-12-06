import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  icon: keyof typeof Ionicons.glyphMap;
  colorClass: string; // Tailwind color class (e.g., 'text-primary', 'text-secondary')
  bgClass: string;    // Tailwind bg class (e.g., 'bg-primary/10', 'bg-secondary/10')
}

export function StatCard({ label, value, change, icon, colorClass, bgClass }: StatCardProps) {
  return (
    <View className="flex-1 bg-surface rounded-2xl p-4 shadow-card">
      <View className="flex-row items-start justify-between">
        <View>
          <View className={`w-8 h-8 rounded-lg items-center justify-center mb-2 ${bgClass}`}>
            <Ionicons name={icon} size={20} className={colorClass} />
          </View>
          <Text className="text-body-sm text-text-muted">{label}</Text>
          <Text className="text-display-sm text-text-primary font-bold mt-1">{value}</Text>
        </View>
        {change && (
          <View className="flex-row items-center gap-1 px-2 py-1 rounded-full bg-success-light">
            <Ionicons name="trending-up" size={12} className="text-success" />
            <Text className="text-label-sm text-success">{change}</Text>
          </View>
        )}
      </View>
    </View>
  );
}