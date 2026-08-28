import React from 'react';
import { View, Text } from 'react-native';
import { Card } from '@/components/ui/Card';
import { FaceShapeIcon } from '@/components/ui/FaceShapeIcon';
import { FaceShape, faceShapeMap } from '@/constants/faceShapes';
import { colors } from '@/constants/theme';
import { Sparkles } from 'lucide-react-native';

interface FaceShapeSummaryCardProps {
  faceShape: FaceShape;
  confidence: number;
}

export function FaceShapeSummaryCard({ faceShape, confidence }: FaceShapeSummaryCardProps) {
  const shapeInfo = faceShapeMap[faceShape];

  if (!shapeInfo) {
    return null;
  }

  return (
    <Card className="items-center p-xl border-surface-muted dark:border-white/10 bg-surface dark:bg-dark-surface shadow-sm">
      <View className="mb-md">
        <FaceShapeIcon shape={faceShape} size={80} color={colors.accent} />
      </View>
      <Text className="font-manrope-bold text-display text-text-primary dark:text-surface mb-xs capitalize text-center">
        {shapeInfo.label}
      </Text>
      <Text className="font-manrope-semibold text-base text-accent dark:text-accent mb-sm text-center">
        {Math.round(confidence * 100)}% Match
      </Text>
      <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center">
        {shapeInfo.description}
      </Text>
    </Card>
  );
}
