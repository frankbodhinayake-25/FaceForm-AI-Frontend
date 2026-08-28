import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, Check } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { useAnalysisSessionStore } from '@/stores/analysisSessionStore';
import { colors } from '@/constants/theme';

export default function ReviewScreen() {
  const { imageUri, setImageUri } = useAnalysisSessionStore();

  React.useEffect(() => {
    if (!imageUri) {
      router.replace('/analysis/capture');
    }
  }, [imageUri]);

  if (!imageUri) {
    return null;
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      {/* Header */}
      <View className="px-xl pt-md pb-sm">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-lg p-xs"
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeft size={24} color={colors['text-primary']} />
        </TouchableOpacity>
        <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface text-center">
          Confirm Photo
        </Text>
        <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center mt-xs">
          Is this photo okay to analyze?
        </Text>
      </View>

      <View className="flex-1 px-xl mt-sm">
        <Image 
          source={{ uri: imageUri }} 
          className="w-full flex-1 rounded-3xl"
          resizeMode="cover"
        />

        {/* Tips Box */}
        <View className="bg-accent-soft dark:bg-dark-surface rounded-2xl p-lg mt-lg mb-xl">
          <Text className="font-manrope-semibold text-body text-text-primary dark:text-surface mb-sm">
            Tips for best results
          </Text>
          <View className="flex-row items-center mb-xs">
            <Check size={18} color={colors.accent} className="mr-sm" />
            <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70">
              Face well-lit and clear
            </Text>
          </View>
          <View className="flex-row items-center mb-xs">
            <Check size={18} color={colors.accent} className="mr-sm" />
            <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70">
              Looking straight at camera
            </Text>
          </View>
          <View className="flex-row items-center">
            <Check size={18} color={colors.accent} className="mr-sm" />
            <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70">
              No filters or heavy makeup
            </Text>
          </View>
        </View>
      </View>

      {/* Bottom Actions */}
      <View className="flex-row px-xl pb-xl gap-md">
        <Button 
          title="Retake" 
          variant="secondary"
          onPress={() => router.back()} 
          className="flex-1"
        />
        <Button 
          title="Analyze" 
          onPress={() => router.push('/analysis/loading')} 
          className="flex-1"
        />
      </View>
    </SafeAreaView>
  );
}
