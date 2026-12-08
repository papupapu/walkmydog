import { View, Text, TouchableOpacity } from 'react-native';

type Period = 'day' | 'week' | 'month';

interface PeriodSelectorProps {
  selected?: Period;
  onChange?: (period: Period) => void;
}

export function PeriodSelector({ selected = 'week', onChange }: PeriodSelectorProps) {
  const periods: { value: Period; label: string }[] = [
    { value: 'day', label: 'Giorno' },
    { value: 'week', label: 'Settimana' },
    { value: 'month', label: 'Mese' },
  ];

  return (
    <View className="px-4 flex-row gap-2">
      {periods.map((period) => (
        <TouchableOpacity
          key={period.value}
          className={`flex-1 h-10 rounded-xl items-center justify-center ${
            selected === period.value
              ? 'bg-primary-500'
              : 'bg-surface-light'
          } shadow-card`}
          onPress={() => onChange?.(period.value)}
        >
          <Text
            className={`text-label-md ${
              selected === period.value ? 'text-white' : 'text-neutral-600'
            }`}
          >
            {period.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}