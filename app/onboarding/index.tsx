import React, { useRef, useState } from 'react';
import { View, Text, ScrollView, Dimensions, NativeSyntheticEvent, NativeScrollEvent, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { useUserProfileStore } from '@/stores/userProfileStore';
import { ScanFace, Scissors, ShieldAlert } from 'lucide-react-native';
import { colors } from '@/constants/theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface Slide {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  body: string;
}

const slides: Slide[] = [
  {
    icon: <ScanFace size={64} color={colors.accent} />,
    title: 'Find your face shape',
    subtitle: 'One photo. One answer.',
    body: 'Take a front-facing selfie and our AI will classify your face shape into one of five categories — Heart, Oblong, Oval, Round, or Square.',
  },
  {
    icon: <Scissors size={64} color={colors.accent} />,
    title: 'Get grooming advice\nmade for you',
    subtitle: 'Hairstyle · Eyewear · Beard',
    body: 'Each result comes with personalised recommendations for hairstyles, eyewear, and beard styles that complement your unique face shape.',
  },
  {
    icon: <ShieldAlert size={64} color={colors.accent} />,
    title: 'An AI estimate,\nnot a stylist',
    subtitle: 'Transparency first.',
    body: 'This model is a university prototype with ~46% accuracy across 5 classes. Every result shows a full confidence breakdown so you can judge for yourself. Treat it as a starting point, not a final answer.',
  },
];

export default function OnboardingScreen() {
  const setHasSeenOnboarding = useUserProfileStore((state) => state.setHasSeenOnboarding);
  const scrollRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleFinish = () => {
    setHasSeenOnboarding(true);
    router.replace('/(tabs)');
  };

  const handleSkip = () => {
    handleFinish();
  };

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentSlide + 1) * SCREEN_WIDTH, animated: true });
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentSlide(index);
  };

  const isLastSlide = currentSlide === slides.length - 1;

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      {/* Skip button — top right, hidden on last slide */}
      {!isLastSlide && (
        <View className="flex-row justify-end px-xl pt-sm">
          <TouchableOpacity onPress={handleSkip} className="py-xs px-sm">
            <Text className="font-manrope-semibold text-body text-accent">
              Skip
            </Text>
          </TouchableOpacity>
        </View>
      )}
      {isLastSlide && <View className="pt-xl" />}

      {/* Swipeable slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        className="flex-1"
      >
        {slides.map((slide, index) => (
          <View
            key={index}
            style={{ width: SCREEN_WIDTH }}
            className="flex-1 justify-center items-center px-xl"
          >
            <View className="mb-xl opacity-90">
              {slide.icon}
            </View>
            <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface text-center mb-sm">
              {slide.title}
            </Text>
            <Text className="font-manrope-semibold text-body text-accent text-center mb-md">
              {slide.subtitle}
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center leading-6 px-md">
              {slide.body}
            </Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom: dot indicators + CTA */}
      <View className="px-xl pb-xl">
        {/* Dot indicators */}
        <View className="flex-row justify-center gap-2 mb-lg">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${
                index === currentSlide
                  ? 'w-6 bg-accent'
                  : 'w-2 bg-border dark:bg-dark-border'
              }`}
            />
          ))}
        </View>

        {isLastSlide ? (
          <Button title="Get Started" onPress={handleFinish} />
        ) : (
          <Button title="Next" variant="secondary" onPress={handleNext} />
        )}
      </View>
    </SafeAreaView>
  );
}
