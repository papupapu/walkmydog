import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type WalkState = 'idle' | 'tracking' | 'paused';

interface WalkControlsProps {
  onStart: () => void;
  onPause: () => void;
  onEnd: () => void;
  state: WalkState;
}

export function WalkControls({ onStart, onPause, onEnd, state }: WalkControlsProps) {
  const renderIdle = () => (
    <TouchableOpacity
      className="w-full h-14 rounded-xl bg-primary-500 items-center justify-center shadow-fab"
      onPress={onStart}
      activeOpacity={0.9}
    >
      <View className="flex-row items-center gap-3">
        <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
          <Ionicons name="play" size={28} color="white" />
        </View>
        <Text className="text-heading-md text-white font-bold">Inizia passeggiata</Text>
      </View>
    </TouchableOpacity>
  );

  const renderTracking = () => (
    <View className="flex-row gap-3">
      <TouchableOpacity
        className="flex-1 h-14 rounded-xl bg-secondary-500 items-center justify-center shadow-card"
        onPress={onPause}
        activeOpacity={0.9}
      >
        <View className="flex-row items-center gap-2 justify-center">
          <Ionicons name="pause" size={24} color="#171717" />
          <Text className="text-heading-md text-neutral-900 font-bold">Pausa</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        className="w-14 h-14 rounded-xl bg-error-50 items-center justify-center"
        onPress={onEnd}
        activeOpacity={0.9}
      >
        <Ionicons name="stop-circle" size={28} color="#D32F2F" />
      </TouchableOpacity>
    </View>
  );

  const renderPaused = () => (
    <View className="flex-row gap-3">
      <TouchableOpacity
        className="flex-1 h-14 rounded-xl bg-primary-500 items-center justify-center shadow-fab"
        onPress={onStart}
        activeOpacity={0.9}
      >
        <View className="flex-row items-center gap-2 justify-center">
          <Ionicons name="play" size={24} color="white" />
          <Text className="text-heading-md text-white font-bold">Riprendi</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        className="flex-1 h-14 rounded-xl bg-error-50 items-center justify-center"
        onPress={onEnd}
        activeOpacity={0.9}
      >
        <View className="flex-row items-center gap-2 justify-center">
          <Ionicons name="stop" size={24} color="#D32F2F" />
          <Text className="text-heading-md text-error-600 font-bold">Termina</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="px-4 pb-6 px-4">
      {state === 'idle' && renderIdle()}
      {state === 'tracking' && renderTracking()}
      {state === 'paused' && renderPaused()}
    </View>
  );
}