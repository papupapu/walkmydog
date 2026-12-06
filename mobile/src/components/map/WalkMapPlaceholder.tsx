import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function WalkMapPlaceholder() {
  return (
    <View className="relative h-[300px] bg-surface">
      <View className="absolute inset-0 items-center justify-center">
        <View className="items-center gap-4">
          <View className="w-20 h-20 rounded-full bg-primary-light items-center justify-center">
            <Ionicons name="map" size={32} color="var(--color-primary)" />
          </View>
          <Text className="text-heading-md text-text-primary">Mappa del percorso</Text>
          <Text className="text-body-md text-text-muted text-center px-6">
            La mappa apparirà qui durante la passeggiata con il tracciato GPS in tempo reale.
          </Text>
        </View>
      </View>
      {/* Zoom controls placeholder */}
      <View className="absolute bottom-4 right-4 flex-col gap-2">
        <View className="w-10 h-10 bg-surface rounded-lg shadow-card items-center justify-center">
          <Ionicons name="add" size={20} color="var(--color-text-primary)" />
        </View>
        <View className="w-10 h-10 bg-surface rounded-lg shadow-card items-center justify-center">
          <Ionicons name="remove" size={20} color="var(--color-text-primary)" />
        </View>
        <View className="w-10 h-10 bg-surface rounded-lg shadow-card items-center justify-center">
          <Ionicons name="locate" size={20} color="var(--color-primary)" />
        </View>
      </View>
    </View>
  );
}