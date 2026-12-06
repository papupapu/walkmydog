import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';
import { DogProfileCard } from '@/components/ui/DogProfileCard';
import { NextWalkCard } from '@/components/ui/NextWalkCard';
import { TodaySummaryCard } from '@/components/ui/TodaySummaryCard';
import { LastActivityCard } from '@/components/ui/LastActivityCard';
import { StartWalkButton } from '@/components/tracking/StartWalkButton';

export default function HomeScreen() {
  const router = useRouter();

  const handleStartWalk = () => {
    router.push('/walk/track');
  };

  const handleViewSchedule = () => {
    router.push('/schedule');
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={styles.container}>
      {/* Dog Profile */}
      <DogProfileCard name="Buddy" breed="Golden Retriever" age={3} />

      {/* Next Walk */}
      <NextWalkCard
        time="07:30"
        days={['Lun', 'Mar', 'Mer', 'Gio', 'Ven']}
        onPress={handleViewSchedule}
      />

      {/* Start Walk Button - Primary CTA */}
      <StartWalkButton onPress={handleStartWalk} />

      {/* Today Summary */}
      <TodaySummaryCard
        walks={2}
        distance={3.2}
        duration={45}
      />

      {/* Last Activity */}
      <LastActivityCard
        date={format(new Date(), 'dd MMM yyyy')}
        distance={2.1}
        duration={28}
        route="Parco Centrale → Casa"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 100,
    gap: 16,
  },
});