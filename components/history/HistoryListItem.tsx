import React from 'react';
import { View, Text, TouchableOpacity, Image, Animated } from 'react-native';
import { SavedAnalysis } from '@/hooks/useHistory';
import { faceShapeMap, FaceShape } from '@/constants/faceShapes';
import { Trash2 } from 'lucide-react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';

interface HistoryListItemProps {
  analysis: SavedAnalysis;
  onPress: () => void;
  onDelete: () => void;
}

export function HistoryListItem({ analysis, onPress, onDelete }: HistoryListItemProps) {
  const shapeInfo = faceShapeMap[analysis.face_shape as FaceShape];
  const date = new Date(analysis.created_at);
  const dateStr = date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const renderRightActions = (
    progress: Animated.AnimatedInterpolation<number>,
    dragX: Animated.AnimatedInterpolation<number>
  ) => {
    const scale = dragX.interpolate({
      inputRange: [-80, 0],
      outputRange: [1, 0.5],
      extrapolate: 'clamp',
    });

    return (
      <TouchableOpacity 
        onPress={onDelete}
        className="bg-danger justify-center items-center rounded-2xl mb-md ml-sm"
        style={{ width: 80 }}
      >
        <Animated.View style={{ transform: [{ scale }] }}>
          <Trash2 size={24} color="#FFFFFF" />
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const confidenceScore = Math.round(analysis.confidence * 100);
  const isHighConfidence = confidenceScore >= 90;

  return (
    <Swipeable renderRightActions={renderRightActions} overshootRight={false}>
      <TouchableOpacity 
        onPress={onPress}
        className="flex-row items-center p-md bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl shadow-sm mb-md mx-xl"
        activeOpacity={0.7}
      >
        <Image 
          source={{ uri: analysis.image_uri }} 
          className="w-[72px] h-[96px] rounded-xl mr-lg bg-surface-muted dark:bg-white/10"
          resizeMode="cover"
        />
        
        <View className="flex-1 justify-center">
          <Text className="font-manrope-bold text-lg text-text-primary dark:text-surface mb-xs">
            {shapeInfo?.label || analysis.face_shape}
          </Text>
          <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70">
            {dateStr}
          </Text>
        </View>
        
        <View className="justify-center pl-sm">
          <View className={`px-sm py-xs rounded-lg ${isHighConfidence ? 'bg-success/15' : 'bg-[#FF8A65]/15'}`}>
            <Text className={`font-manrope-bold text-base ${isHighConfidence ? 'text-success' : 'text-[#FF8A65]'}`}>
              {confidenceScore}%
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Swipeable>
  );
}
