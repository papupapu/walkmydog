import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { format } from 'date-fns';
import { DogProfileCard } from '@/components/ui/DogProfileCard';
import { NextWalkCard } from '@/components/ui/NextWalkCard';
import { TodaySummaryCard } from '@/components/ui/TodaySummaryCard';
import { LastActivityCard } from '@/components/ui/LastActivityCard';
import { StartWalkButton } from '@/components/tracking/StartWalkButton';
import { useDog } from '@/features/dog/hooks/useDog';
import { useTotalStats, useLastWalk } from '@/features/walks/hooks/useWalks';
import { useNextWalk } from '@/features/schedule/hooks/useNextWalk';

export default function HomeScreen() {
  const router = useRouter();
  const { data: dog } = useDog('default');
  const { data: totalStats } = useTotalStats();
  const { data: lastWalk } = useLastWalk();
  const nextWalk = useNextWalk();

  const handleStartWalk = () => {
    router.push('/walk/track');
  };

  const handleViewSchedule = () => {
    router.push('/schedule');
  };

  const handleOpenDogScreen = () => {
    router.push('/dog');
  };

  return (
    <ScrollView className="flex-1 bg-background-light" contentContainerStyle={styles.container}>
      {/* Dog Profile */}
      <DogProfileCard
        name={dog?.name ?? 'Buddy'}
        breed={dog?.breed ?? 'Golden Retriever'}
        age={dog?.age ?? 3}
        onPress={handleOpenDogScreen}
      />

      {/* Next Walk */}
      {nextWalk ? (
        <NextWalkCard time={nextWalk.time} days={nextWalk.days} onPress={handleViewSchedule} />
      ) : null}

      {/* Start Walk Button - Primary CTA */}
      <StartWalkButton onPress={handleStartWalk} />

      {/* Today Summary */}
      <TodaySummaryCard
        walks={totalStats?.totalWalks ?? 0}
        distance={totalStats ? totalStats.totalDistanceM / 1000 : 0}
        duration={Math.round((totalStats?.totalDurationS ?? 0) / 60)}
      />

      {/* Last Activity */}
      <LastActivityCard
        date={lastWalk ? format(new Date(lastWalk.startedAt), 'dd MMM yyyy') : format(new Date(), 'dd MMM yyyy')}
        distance={lastWalk ? lastWalk.distanceM / 1000 : 0}
        duration={lastWalk ? Math.round(lastWalk.durationS / 60) : 0}
        route={lastWalk?.summary ?? '—'}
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