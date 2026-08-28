import React from 'react';
import { View, Text } from 'react-native';

export interface ProbabilityBarProps {
  label: string;
  probability: number; // 0 to 1
  color: string;
}

export function ProbabilityBar({ label, probability, color }: ProbabilityBarProps) {
  const percentage = Math.round(probability * 100);

  return (
    <View className="flex-row items-center my-xs">
      <Text className="w-20 font-manrope-medium text-body text-text-primary dark:text-surface">
        {label}
      </Text>
      
      <View className="flex-1 h-3 bg-surface-muted dark:bg-dark-background rounded-full mx-md overflow-hidden">
        <View 
          className="h-full rounded-full"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </View>
      
      <Text className="w-12 text-right font-manrope text-caption text-text-secondary dark:text-surface/60">
        {percentage}%
      </Text>
    </View>
  );
}
