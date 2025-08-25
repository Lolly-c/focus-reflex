import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

import { SunkenWrapper } from '@/ui';

type ReactionChartProps = {
  data: number[];
  width?: number;
  height?: number;
  pointYOffset?: number;
  theme: 'light' | 'dark';
  toFixed?: number;
  reverse?: boolean;
};

export const ReactionChart = ({
  data,
  width = 280,
  height = 160,
  pointYOffset = 28,
  theme,
  toFixed = 1,
  reverse = false,
}: ReactionChartProps) => {
  const normalizedData = data.length === 1 ? [0, data[0]] : data;
  const labelWidth = width * 0.1;
  const chartWidth = width * 0.9;
  const maxValue = Math.max(...normalizedData);
  const minValue = Math.min(...normalizedData);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const now = new Date();
  const lastFiveDays = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (4 - i));
    return days[d.getDay() === 0 ? 6 : d.getDay() - 1];
  });

  const points = normalizedData.map((v, i) => {
    const x = labelWidth + (i / (normalizedData.length - 1)) * (chartWidth - 20);

    const y = reverse
      ? ((v - minValue) / (maxValue - minValue)) * (height - 40) + pointYOffset
      : height - ((v - minValue) / (maxValue - minValue)) * (height - 40) - pointYOffset;

    return { x, y };
  });

  const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');

  return (
    <View className="relative -mt-4 items-center">
      <Svg width={width} height={height + 20}>
        <Defs>
          <LinearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="10%" stopColor="#2FB8FF" stopOpacity={1} />
            <Stop offset="100%" stopColor="#2FB8FF" stopOpacity={0.2} />
          </LinearGradient>
        </Defs>

        <Path
          d={pathData}
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth={12}
          strokeLinecap="round"
          strokeOpacity={0.5}
        />

        {points.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={12} fill="#2FB8FF" />
        ))}

        {points.map((p, i) => (
          <SvgText
            key={`label-${i}`}
            x={p.x}
            y={height + 15}
            fontSize={13}
            fill={theme === 'dark' ? '#fff' : '#202122'}
            textAnchor="middle"
          >
            {lastFiveDays[i] ?? ''}
          </SvgText>
        ))}
      </Svg>

      {[...Array(3)].map((_, i) => {
        const y = (height / 3) * i;
        const value = reverse
          ? minValue + ((maxValue - minValue) / 3) * i
          : maxValue - ((maxValue - minValue) / 3) * i;

        return (
          <View className="absolute w-full pt-1" key={i}>
            <Text
              className="absolute text-dark-gray-800 dark:text-white"
              style={{ top: y, left: 0 }}
            >
              {value.toFixed(toFixed)}
            </Text>
            <SunkenWrapper
              level={2}
              size={12}
              className="absolute !-z-50 !w-[90%] dark:!bg-[#202122]"
              style={{ top: y + 4, right: 0 }}
              theme={theme}
            />
          </View>
        );
      })}
    </View>
  );
};
