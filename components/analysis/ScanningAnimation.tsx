import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

export function ScanningAnimation() {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    // Scan line moves up and down
    translateY.value = withRepeat(
      withSequence(
        withTiming(280, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1, // infinite
      false
    );

    // Pulse opacity
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1000 }),
        withTiming(0.4, { duration: 1000 })
      ),
      -1,
      false
    );
  }, []);

  const scanLineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View className="items-center justify-center flex-1">
      {/* Scanning container */}
      <View className="w-64 h-80 rounded-3xl bg-accent-soft dark:bg-dark-surface overflow-hidden relative items-center justify-center">
        {/* Pulsing face silhouette placeholder */}
        <Animated.View
          style={pulseStyle}
          className="w-32 h-40 rounded-full border-2 border-accent/40"
        />

        {/* Scanning line */}
        <Animated.View
          style={[scanLineStyle, { position: 'absolute', left: 0, right: 0, top: 0 }]}
          className="h-1 bg-accent"
        />
      </View>

      <Animated.Text
        style={pulseStyle}
        className="font-manrope-semibold text-display text-text-primary dark:text-surface mt-xl text-center"
      >
        Analyzing your face...
      </Animated.Text>
      <Animated.Text
        style={pulseStyle}
        className="font-manrope text-body text-text-secondary dark:text-surface/70 mt-xs text-center"
      >
        Please wait a moment
      </Animated.Text>
    </View>
  );
}
