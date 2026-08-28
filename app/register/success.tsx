import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { colors } from '@/constants/theme';

export default function RegistrationSuccessScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background px-xl justify-center">
      <View className="items-center justify-center gap-lg">
        {/* Success Icon */}
        <View className="bg-success/10 rounded-full p-xl mb-md">
          <CheckCircle2 size={64} color={colors.success} />
        </View>

        {/* Title & Subtitle */}
        <Text className="font-manrope-bold text-display text-text-primary dark:text-surface text-center">
          Account Created!
        </Text>
        <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center leading-relaxed max-w-xs">
          Your registration was successful. Please log in with your email and password to access the app.
        </Text>

        {/* Go to Login Button */}
        <View className="w-full mt-xl">
          <Button
            title="Go to Login"
            onPress={() => router.replace('/login')}
            className="shadow-md shadow-accent/20"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}
