import React from 'react';
import { View, Text } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { colors } from '@/constants/theme';

export function PrototypeBanner() {
  return (
    <View className="mx-xs my-lg bg-surface-muted dark:bg-dark-surface border border-border/40 dark:border-white/5 rounded-2xl p-md flex-row items-center shadow-sm">
      <View className="w-8 h-8 rounded-lg bg-accent-soft dark:bg-accent/20 items-center justify-center mr-md">
        <Sparkles size={16} color={colors.accent} />
      </View>
      <View className="flex-1">
        <Text className="font-manrope-semibold text-caption text-text-primary dark:text-surface mb-0.5">
          Student Prototype Project
        </Text>
        <Text className="font-manrope text-xs text-text-secondary dark:text-surface/60 leading-4">
          FaceForm is created for academic demonstration. All suggestions are AI estimations.
        </Text>
      </View>
    </View>
  );
}
