import React, { useState } from 'react';
import { View, Text, ScrollView, Share, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { colors } from '@/constants/theme';
import { Button } from '@/components/ui/Button';
import { useAnalysisSessionStore } from '@/stores/analysisSessionStore';
import { useQueryClient } from '@tanstack/react-query';
import { saveHistoryItem } from '@/services/api/history';
import { HISTORY_QUERY_KEY } from '@/hooks/useHistory';
import * as Haptics from 'expo-haptics';

// Sub-components
import { FaceShapeSummaryCard } from '@/components/analysis/FaceShapeSummaryCard';
import { LowConfidenceBanner } from '@/components/analysis/LowConfidenceBanner';
import { ProbabilitiesList } from '@/components/analysis/ProbabilitiesList';
import { RecommendationSection } from '@/components/analysis/RecommendationSection';
import { FacesDetectedBadge } from '@/components/analysis/FacesDetectedBadge';
import { FaceShape } from '@/constants/faceShapes';

export default function ResultScreen() {
  const { imageUri, result, reset } = useAnalysisSessionStore();
  const [isSaving, setIsSaving] = useState(false);
  const [hasSaved, setHasSaved] = useState(false);
  const queryClient = useQueryClient();

  React.useEffect(() => {
    if (!result || !imageUri) {
      router.replace('/analysis/capture');
    }
  }, [result, imageUri]);

  if (!result || !imageUri) {
    return null;
  }

  const handleShare = async () => {
    try {
      const message = `My face shape is ${result.face_shape} (${(result.confidence * 100).toFixed(1)}%)! #FaceFormAI`;
      await Share.share({
        message,
      });
    } catch (error: any) {
      Alert.alert('Error sharing', error.message);
    }
  };

  const handleSave = async () => {
    if (hasSaved) return;
    setIsSaving(true);
    try {
      await saveHistoryItem(result);
      setHasSaved(true);
      queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Success', 'Analysis saved to history!');
    } catch (error: any) {
      Alert.alert('Save Failed', error.message || 'Could not save the analysis.');
      console.error('SAVE ERROR:', error.message, error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      {/* Header */}
      <View className="flex-row items-center px-xl pt-md pb-sm">
        <TouchableOpacity
          onPress={() => router.back()}
          className="p-xs -ml-xs mr-sm"
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeft size={24} color={colors['text-primary']} />
        </TouchableOpacity>
        <Text className="flex-1 font-manrope-semibold text-display text-text-primary dark:text-surface">
          Analysis Result
        </Text>
        <FacesDetectedBadge count={result.faces_detected} />
      </View>

      <ScrollView className="flex-1 px-xl pt-md">

        <View className="mb-md">
          <LowConfidenceBanner confidence={result.confidence} />
        </View>

        <View className="mb-xl">
          <FaceShapeSummaryCard
            faceShape={result.face_shape as FaceShape}
            confidence={result.confidence}
          />
        </View>

        <View className="mb-xl">
          <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface mb-md">
            Probabilities
          </Text>
          <ProbabilitiesList probabilities={result.probabilities} />
        </View>

        <View className="mb-2xl">
          <RecommendationSection 
            recommendations={result.recommendations} 
            faceShape={result.face_shape as FaceShape}
          />
        </View>

        {/* Extra spacing at the bottom of the scroll view */}
        <View className="h-4" />
      </ScrollView>

      <View className="p-xl gap-md border-t border-surface/10 dark:border-white/10 bg-background dark:bg-dark-background">
        <View className="flex-row gap-sm">
          <View className="flex-1">
            <Button
              title={hasSaved ? 'Saved' : 'Save to History'}
              variant="secondary"
              onPress={handleSave}
              disabled={isSaving || hasSaved}
            />
          </View>
          <View className="flex-1">
            <Button
              title="Share"
              variant="secondary"
              onPress={handleShare}
            />
          </View>
        </View>
        <Button
          title="New Analysis"
          onPress={() => {
            reset();
            router.dismissAll();
          }}
        />
      </View>
    </SafeAreaView>
  );
}
