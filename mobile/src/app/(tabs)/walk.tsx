import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { WalkMapPlaceholder } from '@/components/map/WalkMapPlaceholder';
import { WalkControls } from '@/components/tracking/WalkControls';
import { WalkMetrics } from '@/components/tracking/WalkMetrics';

export default function WalkScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      {/* Map placeholder */}
      <WalkMapPlaceholder />

      {/* Metrics */}
      <WalkMetrics
        distance={0}
        duration={0}
        pace={0}
      />

      {/* Controls */}
      <WalkControls
        onStart={() => router.push('/walk/track')}
        onPause={() => {}}
        onEnd={() => {}}
        state="idle"
      />
    </View>
  );
}