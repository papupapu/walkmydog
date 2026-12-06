import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TodaySummaryCardProps {
  walks: number;
  distance: number;
  duration: number;
}

interface StatItem {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  colorClass: string; // Tailwind color class (e.g., 'text-primary', 'text-secondary')
  bgClass: string;    // Tailwind bg class (e.g., 'bg-primary/10', 'bg-secondary/10')
}

export function TodaySummaryCard({ walks, distance, duration }: TodaySummaryCardProps) {
  const stats: StatItem[] = [
    { label: 'Passeggiate', value: walks.toString(), icon: 'paw', colorClass: 'text-primary', bgClass: 'bg-primary/10' },
    { label: 'Distanza (km)', value: distance.toFixed(1), icon: 'navigate', colorClass: 'text-secondary', bgClass: 'bg-secondary/10' },
    { label: 'Tempo (min)', value: duration.toString(), icon: 'time', colorClass: 'text-[#6C63FF]', bgClass: 'bg-[#6C63FF]/10' },
  ];

  return (
    <View className="bg-surface rounded-2xl p-5 shadow-card">
      <Text className="text-heading-sm text-text-primary mb-4">Oggi</Text>
      <View className="flex-row">
        {stats.map((stat, i) => (
          <View key={i} className="flex-1 items-center" style={{ borderRightWidth: i < 2 ? 1 : 0, borderRightColor: 'var(--color-border)' }}>
            <View className={`w-10 h-10 rounded-xl items-center justify-center ${stat.bgClass}`}>
              <Ionicons name={stat.icon} size={22} className={stat.colorClass} />
            </View>
            <Text className="text-display-sm text-text-primary font-bold mt-2">{stat.value}</Text>
            <Text className="text-body-sm text-text-muted mt-1">{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}