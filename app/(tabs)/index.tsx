import React from 'react';
import { ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Camera, ChevronRight, Bell, ClipboardList, Lightbulb, BookmarkCheck, UserCircle } from 'lucide-react-native';
import { useAuthStore } from '@/stores/authStore';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';
import { colors } from '@/constants/theme';

const quickActions = [
  { icon: ClipboardList, label: 'History', route: '/(tabs)/history' as const, description: 'View past scans' },
  { icon: Lightbulb, label: 'Style Tips', route: '/analysis/capture' as const, description: 'Get styling advice' },
  { icon: BookmarkCheck, label: 'Saved Results', route: '/(tabs)/history' as const, description: 'Access saved profiles' },
  { icon: UserCircle, label: 'Profile', route: '/(tabs)/profile' as const, description: 'Manage account' },
];

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name ? user.name.split(' ')[0] : 'there';

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <ScrollView className="flex-1 px-xl pt-lg" showsVerticalScrollIndicator={false}>
        {/* Greeting row */}
        <View className="flex-row justify-between items-center mb-xs mt-md">
          <View>
            <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface">
              Hello, {firstName}
            </Text>
            <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70 mt-1">
              Ready to find your face shape?
            </Text>
          </View>
          <TouchableOpacity className="p-sm bg-surface-muted dark:bg-white/5 rounded-full border border-border/10">
            <Bell size={20} color={colors['text-primary']} />
          </TouchableOpacity>
        </View>

        {/* Hero Card — Start New Analysis */}
        <TouchableOpacity
          className="bg-accent rounded-2xl p-xl flex-row items-center mb-xl mt-lg"
          activeOpacity={0.85}
          onPress={() => router.push('/analysis/capture')}
        >
          <View className="bg-white/20 rounded-xl p-md mr-lg">
            <Camera size={28} color="#FFFFFF" />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-semibold text-title text-white mb-xs">
              Start New Analysis
            </Text>
            <Text className="font-manrope text-caption text-white/80">
              Take a selfie or upload{'\n'}a clear photo
            </Text>
          </View>
          <ChevronRight size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Quick Actions */}
        <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface mb-md">
          Quick Actions
        </Text>
        <View className="flex-row flex-wrap justify-between mb-xl">
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.label}
              className="bg-surface dark:bg-dark-surface border border-border/30 dark:border-white/5 rounded-2xl p-md mb-md items-start shadow-sm"
              style={{ width: '48%' }}
              activeOpacity={0.7}
              onPress={() => router.push(action.route)}
            >
              <View className="bg-accent-soft dark:bg-accent/20 rounded-xl p-sm mb-md">
                <action.icon size={20} color={colors.accent} />
              </View>
              <Text className="font-manrope-semibold text-caption text-text-primary dark:text-surface mb-0.5">
                {action.label}
              </Text>
              <Text className="font-manrope text-xs text-text-secondary dark:text-surface/50" numberOfLines={1}>
                {action.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <PrototypeBanner />
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
