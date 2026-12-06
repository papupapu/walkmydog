import { View, Text, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ScheduleItemProps {
  item: {
    id: string;
    time: string;
    days: string[];
    enabled: boolean;
    label: string;
  };
  onPress: () => void;
  onToggle: (enabled: boolean) => void;
}

export function ScheduleItem({ item, onPress, onToggle }: ScheduleItemProps) {
  return (
    <TouchableOpacity className="bg-surface rounded-2xl p-4 shadow-card" onPress={onPress} activeOpacity={0.8}>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-4 flex-1">
          <View className="w-12 h-12 bg-primary-light rounded-xl items-center justify-center">
            <Ionicons name="alarm" size={24} color="var(--color-primary)" />
          </View>
          <View>
            <Text className="text-heading-md text-text-primary">{item.label}</Text>
            <Text className="text-display-md text-text-primary font-bold mt-1">{item.time}</Text>
            <View className="flex-row gap-1 mt-2">
              {DAYS.map((day) => (
                <View
                  key={day.short}
                  className={`w-7 h-7 rounded-lg items-center justify-center text-label-sm ${
                    item.days.includes(day.short)
                      ? 'bg-primary text-white'
                      : 'bg-neutral-100 text-text-muted'
                  }`}
                >
                  <Text>{day.short}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
        <Switch
          value={item.enabled}
          onValueChange={onToggle}
          trackColor={{ false: 'var(--color-border)', true: 'var(--color-primary)' }}
          thumbColor={item.enabled ? 'var(--color-primary)' : 'white'}
        />
      </View>
    </TouchableOpacity>
  );
}

const DAYS = [
  { short: 'Lun', full: 'Lunedì' },
  { short: 'Mar', full: 'Martedì' },
  { short: 'Mer', full: 'Mercoledì' },
  { short: 'Gio', full: 'Giovedì' },
  { short: 'Ven', full: 'Venerdì' },
  { short: 'Sab', full: 'Sabato' },
  { short: 'Dom', full: 'Domenica' },
];