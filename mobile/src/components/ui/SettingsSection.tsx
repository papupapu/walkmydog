import { View, Text } from 'react-native';
import { ReactNode } from 'react';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View className="bg-surface-light rounded-2xl shadow-card overflow-hidden">
      <View className="px-4 py-3 border-b border-neutral-200">
        <Text className="text-heading-sm text-neutral-900">{title}</Text>
      </View>
      {children}
    </View>
  );
}