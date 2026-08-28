import React from 'react';
import { View, Text, Platform } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { getConfidenceBand } from '@/utils/confidenceBand';

export interface ConfidenceRingProps {
  confidence: number; // 0 to 1
  size?: number;
  strokeWidth?: number;
  children?: React.ReactNode;
}

export function ConfidenceRing({
  confidence,
  size = 120,
  strokeWidth = 8,
  children,
}: ConfidenceRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - confidence * circumference;

  const { color } = getConfidenceBand(confidence);
  const percentage = Math.round(confidence * 100);

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <View style={{ position: 'absolute' }}>
        <Svg width={size} height={size}>
          {/* Background Track */}
          <Circle
            stroke="#F1EDE6" // surface-muted equivalent
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          {/* Progress Track */}
          <Circle
            stroke={color}
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            rotation="-90"
            {...({ style: { transformOrigin: `${size / 2}px ${size / 2}px` } } as any)}
            {...(Platform.OS !== 'web' ? { originX: size / 2, originY: size / 2 } : {})}
          />
        </Svg>
      </View>
      <View style={{ position: 'absolute', width: '100%', height: '100%' }}>
        {children || (
          <View className="items-center justify-center h-full">
            <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface">
              {percentage}%
            </Text>
            <Text className="font-manrope text-micro text-text-secondary dark:text-surface/60 uppercase tracking-widest">
              Match
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
