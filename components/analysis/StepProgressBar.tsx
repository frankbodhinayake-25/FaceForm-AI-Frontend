import React from 'react';
import { View, Text } from 'react-native';

interface StepProgressBarProps {
  currentStep: number;
  totalSteps?: number;
}

export function StepProgressBar({ currentStep, totalSteps = 2 }: StepProgressBarProps) {
  // We use the `accent` token for the filled bar, and `surface-muted` for the empty background
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <View className="mb-lg">
      <View className="flex-row justify-between mb-sm">
        <Text className="font-manrope-semibold text-body text-text-primary dark:text-surface">
          Step {currentStep} of {totalSteps}
        </Text>
      </View>
      <View className="h-2 bg-surface-muted dark:bg-dark-surface rounded-full overflow-hidden">
        <View 
          className="h-full bg-accent rounded-full" 
          style={{ width: `${progressPercentage}%` }} 
        />
      </View>
    </View>
  );
}
