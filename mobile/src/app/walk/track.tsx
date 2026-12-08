import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { WalkMapPlaceholder } from '@/components/map/WalkMapPlaceholder';
import { WalkMetrics } from '@/components/tracking/WalkMetrics';
import { WalkControls } from '@/components/tracking/WalkControls';
import { useWalkTracking } from '@/features/tracking/hooks/useWalkTracking';

export default function TrackWalkScreen() {
  const router = useRouter();
  const { state, distance, duration, pace, startTracking, pauseTracking, endTracking } = useWalkTracking();

  const handleEnd = async () => {
    await endTracking();
    router.replace('/(tabs)/history');
  };

  return (
    <View className="flex-1 bg-background-light">
      <WalkMapPlaceholder />

      <WalkMetrics
        distance={distance}
        duration={duration}
        pace={pace}
      />

      <WalkControls
        onStart={startTracking}
        onPause={pauseTracking}
        onEnd={handleEnd}
        state={state}
      />
    </View>
  );
}