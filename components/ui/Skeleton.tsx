import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withSequence,
} from 'react-native-reanimated';
import { twMerge } from 'tailwind-merge';

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  className?: string;
  borderRadius?: number;
}

export function Skeleton({
  width = '100%',
  height = 20,
  className,
  borderRadius = 8,
}: SkeletonProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 800 }),
        withTiming(0.3, { duration: 800 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[{ width: width as any, height: height as any, borderRadius }, animatedStyle]}
      className={twMerge('bg-border dark:bg-border/20', className)}
    />
  );
}
