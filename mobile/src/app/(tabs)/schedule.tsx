import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScheduleItem } from '@/components/ui/ScheduleItem';
import { AddScheduleButton } from '@/components/ui/AddScheduleButton';

const DAYS = [
  { short: 'Lun', full: 'Lunedì' },
  { short: 'Mar', full: 'Martedì' },
  { short: 'Mer', full: 'Mercoledì' },
  { short: 'Gio', full: 'Giovedì' },
  { short: 'Ven', full: 'Venerdì' },
  { short: 'Sab', full: 'Sabato' },
  { short: 'Dom', full: 'Domenica' },
];

const MOCK_SCHEDULE = [
  { id: '1', time: '07:30', days: ['Lun', 'Mar', 'Mer', 'Gio', 'Ven'], enabled: true, label: 'Passeggiata mattutina' },
  { id: '2', time: '19:00', days: ['Lun', 'Mer', 'Ven'], enabled: true, label: 'Passeggiata serale' },
  { id: '3', time: '10:00', days: ['Sab', 'Dom'], enabled: false, label: 'Weekend relax' },
];

export default function ScheduleScreen() {
  const router = useRouter();

  const handleAddSchedule = () => {
    router.push('/schedule/edit');
  };

  const handleEditSchedule = (item: typeof MOCK_SCHEDULE[0]) => {
    router.push(`/schedule/edit?id=${item.id}`);
  };

  return (
    <View className="flex-1 bg-background">
      <View className="px-4 py-4 flex-row items-center justify-between">
        <Text className="text-display-md text-text-primary font-bold">Programma</Text>
        <AddScheduleButton onPress={handleAddSchedule} />
      </View>

      <FlatList
        data={MOCK_SCHEDULE}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ScheduleItem
            item={item}
            onPress={() => handleEditSchedule(item)}
            onToggle={(enabled) => console.log('Toggle', item.id, enabled)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-12">
            <View className="w-20 h-20 rounded-full bg-primary-light items-center justify-center mb-4">
              <Ionicons name="time-outline" size={32} color="var(--color-primary)" />
            </View>
            <Text className="text-heading-md text-text-primary mb-2">Nessun promemoria</Text>
            <Text className="text-body-md text-text-muted text-center px-6 mb-6">
              Aggiungi il tuo primo orario di passeggiata per ricevere notifiche.
            </Text>
            <AddScheduleButton onPress={handleAddSchedule} />
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: { paddingHorizontal: 16, paddingBottom: 100, gap: 12 },
  separator: { height: 1 },
});