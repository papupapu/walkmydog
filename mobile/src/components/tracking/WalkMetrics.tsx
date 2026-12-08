import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WalkMetricsProps {
  distance: number;
  duration: number;
  pace: number;
}

interface MetricItem {
  label: string;
  value: string;
  icon: keyof typeof Ionicons.glyphMap;
  colorClass: string;
  bgClass: string;
}

export function WalkMetrics({ distance, duration, pace }: WalkMetricsProps) {
  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s}s`;
    return `${s}s`;
  };

  const formatPace = (pace: number) => {
    if (pace <= 0) return '--\'--"/km';
    const min = Math.floor(pace);
    const sec = Math.round((pace - min) * 60);
    return `${min}'${sec.toString().padStart(2, '0')}"`;
  };

  const metrics: MetricItem[] = [
    {
      label: 'Distanza',
      value: distance > 0 ? `${distance.toFixed(2)} km` : '--.-- km',
      icon: 'navigate',
      colorClass: 'text-primary-500',
      bgClass: 'bg-primary-500/10',
    },
    {
      label: 'Durata',
      value: duration > 0 ? formatDuration(duration) : '00:00',
      icon: 'time',
      colorClass: 'text-secondary-500',
      bgClass: 'bg-secondary-500/10',
    },
    {
      label: 'Andatura',
      value: pace > 0 ? formatPace(pace) : '--\'--"/km',
      icon: 'speedometer',
      colorClass: 'text-tertiary-400',
      bgClass: 'bg-tertiary-400/10',
    },
  ];

  return (
    <View className="bg-surface-light mx-4 -mt-6 rounded-2xl p-5 shadow-card-hover z-10">
      <View className="flex-row">
        {metrics.map((metric, i) => (
          <View key={i} className="flex-1 items-center" style={{ borderRightWidth: i < 2 ? 1 : 0, borderRightColor: '#E5E5E5' }}>
            <View className={`w-12 h-12 rounded-xl items-center justify-center mb-2 ${metric.bgClass}`}>
              <Ionicons name={metric.icon} size={24} className={metric.colorClass} />
            </View>
            <Text className="text-display-sm text-neutral-900 font-bold">{metric.value}</Text>
            <Text className="text-body-sm text-neutral-500 mt-1">{metric.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}