import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

interface HistoryItemProps {
  item: {
    id: string;
    date: Date;
    distance: number;
    duration: number;
    route: string;
  };
  onPress: () => void;
}

export function HistoryItem({ item, onPress }: HistoryItemProps) {
  return (
    <TouchableOpacity className="bg-surface-light rounded-2xl p-4 shadow-card" onPress={onPress} activeOpacity={0.8}>
      <View className="flex-row items-start justify-between">
        <View className="flex-row items-center gap-4 flex-1">
          <View className="w-12 h-12 bg-success-50 rounded-xl items-center justify-center">
            <Ionicons name="paw" size={24} color="#388E3C" />
          </View>
          <View>
            <View className="flex-row items-center justify-between">
              <Text className="text-heading-md text-neutral-900">{item.route}</Text>
              <Text className="text-body-sm text-neutral-500">{format(item.date, 'HH:mm')}</Text>
            </View>
            <View className="flex-row gap-4 mt-2">
              <View className="flex-row items-center gap-1">
                <Ionicons name="navigate" size={16} color="#737373" />
                <Text className="text-body-md text-neutral-900">{item.distance.toFixed(1)} km</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Ionicons name="time" size={16} color="#737373" />
                <Text className="text-body-md text-neutral-900">{item.duration} min</Text>
              </View>
              <View className="flex-row items-center gap-1">
                <Ionicons name="speedometer" size={16} color="#737373" />
                <Text className="text-body-md text-neutral-600">
                  {(item.distance / (item.duration / 60)).toFixed(1)} km/h
                </Text>
              </View>
            </View>
          </View>
        </View>
        <Ionicons name="chevron-forward" size={24} color="#737373" />
      </View>
    </TouchableOpacity>
  );
}