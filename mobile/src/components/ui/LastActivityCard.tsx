import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface LastActivityCardProps {
  date: string;
  distance: number;
  duration: number;
  route: string;
  onPress?: () => void;
}

export function LastActivityCard({ date, distance, duration, route, onPress }: LastActivityCardProps) {
  return (
    <TouchableOpacity className="bg-surface rounded-2xl p-5 shadow-card" onPress={onPress} activeOpacity={0.8}>
      <View className="flex-row items-start justify-between">
        <View className="flex-1">
          <View className="flex-row items-center gap-2 mb-2">
            <View className="w-8 h-8 rounded-lg bg-success-light items-center justify-center">
              <Ionicons name="checkmark-circle" size={18} color="var(--color-success)" />
            </View>
            <Text className="text-heading-sm text-text-primary">Ultima passeggiata</Text>
            <Text className="text-body-sm text-text-muted ml-auto">{date}</Text>
          </View>
          <Text className="text-body-md text-text-secondary mb-1">{route}</Text>
          <View className="flex-row gap-6 mt-3">
            <View className="flex-row items-center gap-2">
              <Ionicons name="navigate" size={18} color="var(--color-text-muted)" />
              <Text className="text-body-md text-text-primary">{distance.toFixed(1)} km</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Ionicons name="time" size={18} color="var(--color-text-muted)" />
              <Text className="text-body-md text-text-primary">{duration} min</Text>
            </View>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={24} color="var(--color-text-muted)" />
      </View>
    </TouchableOpacity>
  );
}