import React from 'react';
import { View, Text } from 'react-native';
import { AlertTriangle, CheckCircle2 } from 'lucide-react-native';
import { colors } from '@/constants/theme';
import { getConfidenceBand } from '@/utils/confidenceBand';

interface LowConfidenceBannerProps {
  confidence: number;
}

export function LowConfidenceBanner({ confidence }: LowConfidenceBannerProps) {
  const { band } = getConfidenceBand(confidence);

  if (band === 'high') {
    return (
      <View className="bg-success/10 border border-success/20 rounded-lg p-md flex-row items-start">
        <CheckCircle2 color={colors.success} size={20} className="mt-xs mr-sm" />
        <View className="flex-1">
          <Text className="font-manrope-semibold text-body text-success mb-xs">
            High Confidence Result
          </Text>
          <Text className="font-manrope text-caption text-success">
            This result is highly reliable — perfect for exploring recommendations.
          </Text>
        </View>
      </View>
    );
  }

  if (band === 'moderate') {
    return (
      <View className="bg-warning/10 border border-warning/20 rounded-lg p-md flex-row items-start">
        <AlertTriangle color={colors.warning} size={20} className="mt-xs mr-sm" />
        <View className="flex-1">
          <Text className="font-manrope-semibold text-body text-warning mb-xs">
            Moderate Confidence Result
          </Text>
          <Text className="font-manrope text-caption text-warning">
            The model is moderately confident in this shape. It's a solid starting point.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="bg-danger/10 border border-danger/20 rounded-lg p-md flex-row items-start">
      <AlertTriangle color={colors.danger} size={20} className="mt-xs mr-sm" />
      <View className="flex-1">
        <Text className="font-manrope-semibold text-body text-danger mb-xs">
          Low Confidence Result
        </Text>
        <Text className="font-manrope text-caption text-danger">
          This result is less certain than usual — treat it as a starting point, not a final answer.
        </Text>
      </View>
    </View>
  );
}
