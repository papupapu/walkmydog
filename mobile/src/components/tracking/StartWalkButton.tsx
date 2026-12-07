import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface StartWalkButtonProps {
  onPress: () => void;
  disabled?: boolean;
}

export function StartWalkButton({ onPress, disabled = false }: StartWalkButtonProps) {
  return (
    <TouchableOpacity
      className="w-full h-16 rounded-xl items-center justify-center shadow-fab"
      style={[
        styles.button,
        disabled && styles.buttonDisabled,
      ]}
      onPress={onPress}
      activeOpacity={disabled ? 1 : 0.9}
      disabled={disabled}
    >
      <View className="flex-row items-center gap-3">
        <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
          <Ionicons name="play" size={28} color="white" />
        </View>
        <View>
          <Text className="text-heading-md text-white font-bold">Inizia passeggiata</Text>
          <Text className="text-body-sm text-white/80">Tocca per iniziare il tracking GPS</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#7CB330',
  },
  buttonDisabled: {
    backgroundColor: '#737373',
  },
});