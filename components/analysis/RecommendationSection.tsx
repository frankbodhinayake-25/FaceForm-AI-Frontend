import React from 'react';
import { View, Text } from 'react-native';
import { RecommendationBlock } from '@/services/api/types';
import { FaceShape } from '@/constants/faceShapes';

export interface RecommendationSectionProps {
  recommendations: RecommendationBlock;
  faceShape: FaceShape;
}

export function RecommendationSection({ recommendations, faceShape }: RecommendationSectionProps) {
  return (
    <View className="w-full">
      <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface text-center mb-xs">
        Style Recommendations
      </Text>
      <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center mb-xl capitalize">
        Based on your {faceShape} face shape
      </Text>

      <View className="gap-md">
        {recommendations.hairstyle && (
          <View className="bg-surface dark:bg-dark-surface rounded-2xl p-lg border border-surface-muted dark:border-white/10 shadow-sm">
            <Text className="font-manrope-bold text-title text-text-primary dark:text-surface mb-sm">
              Hairstyles
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 leading-relaxed">
              {recommendations.hairstyle}
            </Text>
          </View>
        )}

        {recommendations.eyewear && (
          <View className="bg-surface dark:bg-dark-surface rounded-2xl p-lg border border-surface-muted dark:border-white/10 shadow-sm">
            <Text className="font-manrope-bold text-title text-text-primary dark:text-surface mb-sm">
              Eyewear
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 leading-relaxed">
              {recommendations.eyewear}
            </Text>
          </View>
        )}

        {recommendations.beard_style && (
          <View className="bg-surface dark:bg-dark-surface rounded-2xl p-lg border border-surface-muted dark:border-white/10 shadow-sm">
            <Text className="font-manrope-bold text-title text-text-primary dark:text-surface mb-sm">
              Beard Style
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 leading-relaxed">
              {recommendations.beard_style}
            </Text>
          </View>
        )}

        {recommendations.notes && (
          <View className="bg-accent-soft dark:bg-dark-surface rounded-2xl p-lg mt-sm">
            <Text className="font-manrope-bold text-title text-text-primary dark:text-surface mb-sm">
              Tips
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 leading-relaxed">
              {recommendations.notes}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
