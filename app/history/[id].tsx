import React from 'react';
import { View, Text, ScrollView, Share, Alert, ActivityIndicator, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { useAnalysis, useDeleteAnalysis } from '@/hooks/useHistory';
import { Skeleton } from '@/components/ui/Skeleton';
import * as Haptics from 'expo-haptics';
import { ArrowLeft } from 'lucide-react-native';
import { colors } from '@/constants/theme';

// Sub-components
import { FaceShapeSummaryCard } from '@/components/analysis/FaceShapeSummaryCard';
import { LowConfidenceBanner } from '@/components/analysis/LowConfidenceBanner';
import { ProbabilitiesList } from '@/components/analysis/ProbabilitiesList';
import { RecommendationSection } from '@/components/analysis/RecommendationSection';
import { FacesDetectedBadge } from '@/components/analysis/FacesDetectedBadge';
import { FaceShape } from '@/constants/faceShapes';

export default function HistoryDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: analysis, isLoading } = useAnalysis(id);
  const { mutate: deleteAnalysis } = useDeleteAnalysis();

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top', 'bottom']}>
        <View className="flex-1 p-xl">
          <View className="flex-row items-center justify-between mb-lg">
            <Skeleton width={180} height={36} />
            <Skeleton width={80} height={24} borderRadius={12} />
          </View>
          <View className="mb-xl items-center">
            <Skeleton width="100%" height={240} borderRadius={24} />
          </View>
          <View className="mb-xl">
            <Skeleton width={140} height={28} className="mb-md" />
            <Skeleton width="100%" height={160} borderRadius={16} />
          </View>
          <View className="mb-xl">
            <Skeleton width={200} height={28} className="mb-md" />
            <Skeleton width="100%" height={200} borderRadius={16} />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  if (!analysis) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background justify-center items-center p-xl">
        <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface mb-md">
          Analysis not found
        </Text>
        <Button title="Go Back" onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const result = analysis.response_json;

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

  const handleDelete = () => {
    const performDelete = () => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      deleteAnalysis(analysis.id, {
        onSuccess: () => {
          router.back();
        }
      });
    };

    if (Platform.OS === 'web') {
      const confirmed = window.confirm('Are you sure you want to delete this analysis? This action cannot be undone.');
      if (confirmed) {
        performDelete();
      }
    } else {
      Alert.alert(
        'Delete Analysis',
        'Are you sure you want to delete this analysis? This action cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'Delete', 
            style: 'destructive', 
            onPress: performDelete
          },
        ]
      );
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top', 'bottom']}>
      <ScrollView className="flex-1 p-xl">
        <View className="flex-row items-center mb-lg">
          <TouchableOpacity
            onPress={() => router.back()}
            className="p-xs -ml-xs mr-sm"
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <ArrowLeft size={24} color={colors['text-primary']} />
          </TouchableOpacity>
          <Text className="flex-1 font-manrope-semibold text-display text-text-primary dark:text-surface">
            Saved Analysis
          </Text>
          <FacesDetectedBadge count={result.faces_detected} />
        </View>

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

        <View className="h-4" />
      </ScrollView>

      <View className="p-xl gap-md border-t border-surface/10 dark:border-white/10 bg-background dark:bg-dark-background">
        <View className="flex-row gap-sm">
          <View className="flex-1">
            <Button
              title="Delete"
              variant="destructive"
              onPress={handleDelete}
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
          title="Done"
          onPress={() => router.back()}
        />
      </View>
    </SafeAreaView>
  );
}
