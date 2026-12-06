import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Text as SvgText, Line, Polyline, Circle } from 'react-native-svg';

interface WeeklyChartProps {
  data?: number[];
  labels?: string[];
}

export function WeeklyChart({ data = [2.1, 3.2, 0, 2.8, 3.5, 4.1, 1.8], labels = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'] }: WeeklyChartProps) {
  const width = 340;
  const height = 180;
  const padding = 20;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxValue = Math.max(...data, 5);
  const stepX = chartWidth / (data.length - 1);

  const getY = (value: number) => padding + chartHeight - (value / maxValue) * chartHeight;
  const getX = (index: number) => padding + index * stepX;

  const points = data.map((value, i) => `${getX(i)},${getY(value)}`).join(' ');

  return (
    <View className="px-4 mb-4">
      <Text className="text-heading-md text-text-primary mb-4">Distanza settimanale (km)</Text>
      <View className="bg-surface rounded-2xl p-4 shadow-card">
        <Svg width={width} height={height}>
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <Line
              key={ratio}
              x1={padding}
              y1={padding + chartHeight * (1 - ratio)}
              x2={width - padding}
              y2={padding + chartHeight * (1 - ratio)}
              stroke="var(--color-border)"
              strokeWidth={1}
              strokeDasharray="4,4"
            />
          ))}

          {/* Y-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <SvgText
              key={ratio}
              x={8}
              y={padding + chartHeight * (1 - ratio) + 4}
              fontSize={10}
              fill="var(--color-text-muted)"
              textAnchor="end"
            >
              {(maxValue * ratio).toFixed(1)}
            </SvgText>
          ))}

          {/* Area under curve */}
          <Rect
            x={padding}
            y={getY(0)}
            width={chartWidth}
            height={chartHeight - (getY(0) - padding)}
            fill="var(--color-primary)"
            opacity={0.1}
          />

          {/* Line */}
          <Polyline
            points={points}
            stroke="var(--color-primary)"
            strokeWidth={3}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data points */}
          {data.map((value, i) => (
            <Circle
              key={i}
              cx={getX(i)}
              cy={getY(value)}
              r={6}
              fill="var(--color-primary)"
              stroke="var(--color-surface)"
              strokeWidth={3}
            />
          ))}

          {/* X-axis labels */}
          {labels.map((label, i) => (
            <SvgText
              key={i}
              x={getX(i)}
              y={height - 8}
              fontSize={11}
              fill="var(--color-text-secondary)"
              textAnchor="middle"
            >
              {label}
            </SvgText>
          ))}
        </Svg>
      </View>
    </View>
  );
}