import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SettingsItemProps {
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  trailing?: string;
  onPress?: () => void;
  destructive?: boolean;
}

export function SettingsItem({ title, subtitle, icon, trailing, onPress, destructive = false }: SettingsItemProps) {
  return (
    <TouchableOpacity
      className="flex-row items-center justify-between px-4 py-3 border-t border-neutral-200"
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <View className="flex-row items-center gap-4 flex-1">
        <View className="w-9 h-9 rounded-lg items-center justify-center" style={{ backgroundColor: destructive ? '#FDEDEC' : '#F1F8E9' }}>
          <Ionicons name={icon} size={20} color={destructive ? '#D32F2F' : '#7CB330'} />
        </View>
        <View>
          <Text className={`text-body-md ${destructive ? 'text-error-600' : 'text-neutral-900'}`}>{title}</Text>
          {subtitle && <Text className="text-body-sm text-neutral-500 mt-1">{subtitle}</Text>}
        </View>
      </View>
      <View className="flex-row items-center gap-3">
        {trailing && <Text className="text-body-md text-neutral-500">{trailing}</Text>}
        {onPress && <Ionicons name="chevron-forward" size={20} color="#737373" />}
      </View>
    </TouchableOpacity>
  );
}