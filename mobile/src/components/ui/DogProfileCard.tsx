import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface DogProfileCardProps {
  name: string;
  breed: string;
  age: number;
  photoUri?: string;
  onPress?: () => void;
}

interface DogProfileCardContentProps {
  name: string;
  breed: string;
  age: number;
  photoUri?: string;
}

function DogProfileCardContent({ name, breed, age, photoUri }: DogProfileCardContentProps) {
  return (
    <View className="flex-row items-center gap-4">
      <View className="relative">
        {photoUri ? (
          <Image
            source={{ uri: photoUri }}
            className="w-20 h-20 rounded-full"
            resizeMode="cover"
          />
        ) : (
          <View className="w-20 h-20 rounded-full bg-primary-50 items-center justify-center">
            <Ionicons name="paw" size={32} className="text-primary-500" />
          </View>
        )}
        <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary-500 rounded-full items-center justify-center">
          <Ionicons name="camera" size={16} className="text-neutral-900" />
        </View>
      </View>
      <View className="flex-1">
        <Text className="text-display-sm text-neutral-900">{name}</Text>
        <Text className="text-body-md text-neutral-600 mt-1">{breed}</Text>
        <View className="flex-row items-center gap-2 mt-2">
          <Ionicons name="calendar" size={16} className="text-neutral-500" />
          <Text className="text-body-sm text-neutral-500">{age} anni</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={24} className="text-neutral-500" />
    </View>
  );
}

export function DogProfileCard({ name, breed, age, photoUri, onPress }: DogProfileCardProps) {
  if (onPress) {
    return (
      <TouchableOpacity className="bg-surface-light rounded-2xl p-6 shadow-card" onPress={onPress} activeOpacity={0.8}>
        <DogProfileCardContent name={name} breed={breed} age={age} photoUri={photoUri} />
      </TouchableOpacity>
    );
  }

  return (
    <View className="bg-surface-light rounded-2xl p-6 shadow-card">
      <DogProfileCardContent name={name} breed={breed} age={age} photoUri={photoUri} />
    </View>
  );
}