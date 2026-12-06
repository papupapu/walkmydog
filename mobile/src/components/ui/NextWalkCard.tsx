import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface NextWalkCardProps {
  time: string;
  days: string[];
  onPress: () => void;
}

export function NextWalkCard({ time, days, onPress }: NextWalkCardProps) {
  return (
    <TouchableOpacity className="bg-surface rounded-2xl p-5 shadow-card" onPress={onPress} activeOpacity={0.8}>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-4">
          <View className="w-12 h-12 bg-secondary-light rounded-xl items-center justify-center">
            <Ionicons name="alarm" size={24} color="var(--color-secondary)" />
          </View>
          <View>
            <Text className="text-heading-md text-text-primary">Prossima passeggiata</Text>
            <Text className="text-display-md text-text-primary font-bold mt-1">{time}</Text>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={24} color="var(--color-text-muted)" />
      </View>
      <View className="flex-row gap-2 mt-4 ml-12">
        {days.map((day, i) => (
          <View key={i} className="w-8 h-8 rounded-lg bg-primary-light items-center justify-center">
            <Text className="text-label-md text-primary">{day}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}