import { View, Text, StyleSheet } from 'react-native';
import { ReactNode } from 'react';

interface SettingsSectionProps {
  title: string;
  children: ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View className="bg-surface rounded-2xl shadow-card overflow-hidden">
      <View className="px-4 py-3 border-b border-border">
        <Text className="text-heading-sm text-text-primary">{title}</Text>
      </View>
      {children}
    </View>
  );
}