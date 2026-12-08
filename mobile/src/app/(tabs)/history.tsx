import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { HistoryItem } from '@/components/ui/HistoryItem';
import { format } from 'date-fns';
import { it } from 'date-fns/locale/it';

const MOCK_HISTORY = [
  { id: '1', date: new Date('2024-01-15T07:30:00'), distance: 3.2, duration: 45, route: 'Parco Centrale → Casa' },
  { id: '2', date: new Date('2024-01-14T19:00:00'), distance: 2.1, duration: 28, route: 'Giro del quartiere' },
  { id: '3', date: new Date('2024-01-13T07:30:00'), distance: 3.5, duration: 52, route: 'Parco Centrale → Casa' },
  { id: '4', date: new Date('2024-01-12T19:00:00'), distance: 1.8, duration: 22, route: 'Viale degli Olmi' },
  { id: '5', date: new Date('2024-01-11T07:30:00'), distance: 3.0, duration: 42, route: 'Parco Centrale → Casa' },
  { id: '6', date: new Date('2024-01-10T19:00:00'), distance: 2.5, duration: 35, route: 'Lungofiume' },
];

export default function HistoryScreen() {
  const router = useRouter();

  const groupedHistory = MOCK_HISTORY.reduce((acc, walk) => {
    const dateKey = format(walk.date, 'EEEE dd MMMM yyyy', { locale: it });
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(walk);
    return acc;
  }, {} as Record<string, typeof MOCK_HISTORY>);

  const sections = Object.entries(groupedHistory);

  return (
    <View className="flex-1 bg-background-light">
      <View className="px-4 py-4 flex-row items-center justify-between">
        <Text className="text-display-md text-neutral-900 font-bold">Storico</Text>
        <Text className="text-body-md text-neutral-500">{MOCK_HISTORY.length} passeggiate</Text>
      </View>

      <FlatList
        data={sections}
        keyExtractor={([date]) => date}
        renderItem={({ item: [date, walks] }) => (
          <View className="px-4 pb-4">
            <Text className="text-heading-sm text-neutral-600 mb-3 capitalize">{date}</Text>
            <FlatList
              data={walks}
              keyExtractor={(walk) => walk.id}
              renderItem={({ item }) => (
                <HistoryItem
                  item={item}
                  onPress={() => router.push(`/walk/detail/${item.id}`)}
                />
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-12">
            <View className="w-20 h-20 rounded-full bg-primary-50 items-center justify-center mb-4">
              <Ionicons name="list-outline" size={32} color="#7CB330" />
            </View>
            <Text className="text-heading-md text-neutral-900 mb-2">Nessuna passeggiata</Text>
            <Text className="text-body-md text-neutral-500 text-center px-6">
              Inizia la tua prima passeggiata per vedere qui lo storico.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContent: { paddingBottom: 100, gap: 16 },
  separator: { height: 8 },
});