import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StatCard } from '@/components/ui/StatCard';
import { PeriodSelector } from '@/components/ui/PeriodSelector';
import { WeeklyChart } from '@/components/ui/WeeklyChart';

interface DetailStat {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function StatsScreen() {
  const detailStats: DetailStat[] = [
    { label: 'Giorno più attivo', value: 'Sabato', icon: 'calendar' },
    { label: 'Orario preferito', value: '07:30', icon: 'time' },
    { label: 'Passeggiata più lunga', value: '5.2 km', icon: 'navigate' },
    { label: 'Velocità media', value: '4.3 km/h', icon: 'speedometer' },
  ];

  return (
    <ScrollView className="flex-1 bg-background-light" contentContainerStyle={styles.container}>
      <View className="px-4 py-4 flex-row items-center justify-between">
        <Text className="text-display-md text-neutral-900 font-bold">Statistiche</Text>
        <Ionicons name="filter-outline" size={24} className="text-neutral-600" />
      </View>

      <PeriodSelector />

      {/* Summary Cards */}
      <View className="px-4 gap-4 mb-6">
        <View className="flex-row gap-4">
          <StatCard
            label="Passeggiate"
            value="12"
            change="+2"
            icon="paw"
            colorClass="text-primary-500"
            bgClass="bg-primary-500/10"
          />
          <StatCard
            label="Km totali"
            value="34.2"
            change="+5.1"
            icon="navigate"
            colorClass="text-secondary-500"
            bgClass="bg-secondary-500/10"
          />
        </View>
        <View className="flex-row gap-4">
          <StatCard
            label="Tempo totale"
            value="7h 30m"
            change="+1h 15m"
            icon="time"
            colorClass="text-tertiary-400"
            bgClass="bg-tertiary-400/10"
          />
          <StatCard
            label="Media/uscita"
            value="2.85 km"
            change="+0.15"
            icon="speedometer"
            colorClass="text-coral-400"
            bgClass="bg-coral-400/10"
          />
        </View>
      </View>

      {/* Weekly Chart */}
      <WeeklyChart />

      {/* Additional Stats */}
      <View className="px-4 gap-4">
        <Text className="text-heading-md text-neutral-900">Dettagli</Text>
        <View className="bg-surface-light rounded-2xl p-4 shadow-card">
          <View className="gap-3">
            {detailStats.map((stat, i) => (
              <View key={i} className="flex-row items-center justify-between py-2" style={{ borderBottomWidth: i < 3 ? 1 : 0, borderBottomColor: '#E5E5E5' }}>
                <View className="flex-row items-center gap-3">
                  <View className="w-8 h-8 rounded-lg bg-primary-50 items-center justify-center">
                    <Ionicons name={stat.icon} size={18} className="text-primary-500" />
                  </View>
                  <Text className="text-body-md text-neutral-600">{stat.label}</Text>
                </View>
                <Text className="text-body-md text-neutral-900 font-medium">{stat.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 16, paddingBottom: 100, gap: 16 },
});