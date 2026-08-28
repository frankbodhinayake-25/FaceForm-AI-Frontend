import React from 'react';
import { View } from 'react-native';
import { ProbabilityBar } from '@/components/ui/ProbabilityBar';
import { FaceShape, faceShapeMap } from '@/constants/faceShapes';
import { colors } from '@/constants/theme';

export interface ProbabilitiesListProps {
  probabilities: Record<string, number>;
}

export function ProbabilitiesList({ probabilities }: ProbabilitiesListProps) {
  // Sort shapes by probability, descending
  const sortedShapes = Object.entries(probabilities)
    .sort(([, a], [, b]) => b - a)
    .map(([shape]) => shape as FaceShape);

  return (
    <View className="gap-sm">
      {sortedShapes.map((shape) => {
        const shapeInfo = faceShapeMap[shape];
        if (!shapeInfo) return null; // Fallback in case API returns an unknown shape

        return (
          <ProbabilityBar
            key={shape}
            label={shapeInfo.label}
            probability={probabilities[shape]}
            color={colors.accent}
          />
        );
      })}
    </View>
  );
}
