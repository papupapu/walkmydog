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
          <View className="w-20 h-20 rounded-full bg-primary-light items-center justify-center">
            <Ionicons name="paw" size={32} className="text-primary" />
          </View>
        )}
        <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full items-center justify-center">
          <Ionicons name="camera" size={16} className="text-text-primary" />
        </View>
      </View>
      <View className="flex-1">
        <Text className="text-display-sm text-text-primary">{name}</Text>
        <Text className="text-body-md text-text-secondary mt-1">{breed}</Text>
        <View className="flex-row items-center gap-2 mt-2">
          <Ionicons name="calendar" size={16} className="text-text-muted" />
          <Text className="text-body-sm text-text-muted">{age} anni</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={24} className="text-text-muted" />
    </View>
  );
}

export function DogProfileCard({ name, breed, age, photoUri, onPress }: DogProfileCardProps) {
  if (onPress) {
    return (
      <TouchableOpacity className="bg-surface rounded-2xl p-6 shadow-card" onPress={onPress} activeOpacity={0.8}>
        <DogProfileCardContent name={name} breed={breed} age={age} photoUri={photoUri} />
      </TouchableOpacity>
    );
  }

  return (
    <View className="bg-surface rounded-2xl p-6 shadow-card">
      <DogProfileCardContent name={name} breed={breed} age={age} photoUri={photoUri} />
    </View>
  );
}