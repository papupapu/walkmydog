import { useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useDog, useUpsertDog } from '@/features/dog/hooks/useDog';
import type { Dog } from '@/lib/db-operations';

interface DogEditFormProps {
  dog: Dog;
  onSave: (updates: { name: string; breed?: string; age?: number }) => void | Promise<void>;
}

function DogEditForm({ dog, onSave }: DogEditFormProps) {
  const [name, setName] = useState(dog.name);
  const [breed, setBreed] = useState(dog.breed ?? '');
  const [age, setAge] = useState(dog.age != null ? String(dog.age) : '');

  const canSave = name.trim() !== '';

  const handleSave = async () => {
    if (!canSave) return;
    const parsedAge = age.trim() !== '' ? parseInt(age, 10) : undefined;
    await onSave({
      name: name.trim(),
      breed: breed.trim() || undefined,
      age: parsedAge !== undefined && !Number.isNaN(parsedAge) ? parsedAge : undefined,
    });
  };

  return (
    <View className="w-full">
      <View className="bg-surface-light rounded-2xl p-6 shadow-card">
        <Text className="text-body-md text-neutral-900 mb-2">Nome</Text>
        <TextInput
          className="bg-surface-light rounded-lg px-3 py-2 mb-4 text-body-md text-neutral-900"
          value={name}
          onChangeText={setName}
          placeholder="Nome del cane"
        />
        <Text className="text-body-md text-neutral-900 mb-2">Razza</Text>
        <TextInput
          className="bg-surface-light rounded-lg px-3 py-2 mb-4 text-body-md text-neutral-900"
          value={breed}
          onChangeText={setBreed}
          placeholder="Razza"
        />
        <Text className="text-body-md text-neutral-900 mb-2">Età</Text>
        <TextInput
          className="bg-surface-light rounded-lg px-3 py-2 mb-6 text-body-md text-neutral-900"
          value={age}
          onChangeText={setAge}
          placeholder="Età (anni)"
          keyboardType="number-pad"
        />
        <TouchableOpacity
          className="bg-primary-500 rounded-xl p-4 items-center mt-4"
          onPress={handleSave}
          disabled={!canSave}
          activeOpacity={0.8}
        >
          <Text className="text-body-md text-white">Salva</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DogEditScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rawId = params['id'];
  const id = typeof rawId === 'string' ? rawId : 'default';
  const { data: dog, isPending } = useDog(id);
  const { mutateAsync: upsertDog } = useUpsertDog();

  const handleSave = async (updates: { name: string; breed?: string; age?: number }) => {
    if (!dog) return;
    await upsertDog({
      id: dog.id,
      name: updates.name,
      breed: updates.breed,
      age: updates.age,
      photoUri: dog.photoUri,
    });
    router.back();
  };

  return (
    <ScrollView className="flex-1 bg-background-light" contentContainerStyle={styles.container}>
      <Text className="text-heading-md text-neutral-900 mb-4">Modifica profilo</Text>
      {isPending ? (
        <View className="flex-1 items-center justify-center py-8">
          <ActivityIndicator size="large" color="#7CB330" />
          <Text className="text-body-md text-neutral-600 mt-2">Caricamento...</Text>
        </View>
      ) : dog ? (
        <DogEditForm dog={dog} onSave={handleSave} />
      ) : (
        <View className="flex-1 items-center justify-center py-8">
          <Text className="text-body-md text-neutral-600">Cane non trovato</Text>
        </View>
      )}
      <TouchableOpacity
        className="bg-neutral-100 rounded-xl p-4 items-center mt-4"
        onPress={() => router.back()}
        activeOpacity={0.8}
      >
        <Text className="text-body-md text-neutral-900">Annulla</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 100, gap: 16 },
});
