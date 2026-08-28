import React from 'react';
import { View, ImageBackground } from 'react-native';
import { Button } from './Button';
import { RefreshCw } from 'lucide-react-native';
import { colors } from '@/constants/theme';

interface ImagePreviewCardProps {
  imageUri: string;
  onRetake: () => void;
  className?: string;
}

export function ImagePreviewCard({ imageUri, onRetake, className = '' }: ImagePreviewCardProps) {
  return (
    <View className={`rounded-xl overflow-hidden bg-surface-muted dark:bg-dark-surface ${className}`}>
      <ImageBackground
        source={{ uri: imageUri }}
        className="w-full h-full justify-end items-end p-md"
        resizeMode="cover"
      >
        <View className="bg-black/30 absolute inset-0" />
        <Button
          variant="secondary"
          className="bg-surface/90 dark:bg-dark-surface/90"
          onPress={onRetake}
          icon={<RefreshCw size={18} color={colors['text-primary']} />}
          title="Retake"
        />
      </ImageBackground>
    </View>
  );
}
