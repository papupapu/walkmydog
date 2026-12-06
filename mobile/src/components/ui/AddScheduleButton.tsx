import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AddScheduleButtonProps {
  onPress: () => void;
  size?: 'small' | 'large';
}

export function AddScheduleButton({ onPress, size = 'small' }: AddScheduleButtonProps) {
  if (size === 'large') {
    return (
      <TouchableOpacity
        className="w-full h-14 rounded-xl bg-primary items-center justify-center shadow-fab"
        onPress={onPress}
        activeOpacity={0.9}
      >
        <View className="flex-row items-center gap-2">
          <Ionicons name="add" size={24} color="white" />
          <Text className="text-heading-md text-white font-bold">Aggiungi promemoria</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      className="w-10 h-10 rounded-xl bg-primary-light items-center justify-center"
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name="add" size={24} color="var(--color-primary)" />
    </TouchableOpacity>
  );
}