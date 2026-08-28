import React, { useState } from 'react';
import { View, Text, ScrollView, Alert, TouchableOpacity, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useUserProfileStore } from '@/stores/userProfileStore';
import { checkHealth } from '@/services/api/health';
import { fetchModelInfo } from '@/services/api/modelInfo';
import * as historyApi from '@/services/api/history';
import { useQueryClient } from '@tanstack/react-query';
import { useAnalyses, HISTORY_QUERY_KEY } from '@/hooks/useHistory';
import * as authApi from '@/services/api/auth';
import { useAuthStore } from '@/stores/authStore';
import { config } from '@/constants/config';
import * as Haptics from 'expo-haptics';
import {
  Sun,
  Moon,
  Smartphone,
  Trash2,
  Wifi,
  Info,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Server,
  Edit2,
  Calendar,
  Activity,
  PieChart,
  LogOut,
  Palette
} from 'lucide-react-native';
import { colors } from '@/constants/theme';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';

type ThemeOption = 'system' | 'light' | 'dark';

const themeOptions: { value: ThemeOption; label: string; icon: React.ReactNode }[] = [
  { value: 'system', label: 'System', icon: <Smartphone size={18} color={colors['text-secondary']} /> },
  { value: 'light', label: 'Light', icon: <Sun size={18} color={colors['text-secondary']} /> },
  { value: 'dark', label: 'Dark', icon: <Moon size={18} color={colors['text-secondary']} /> },
];

export default function ProfileScreen() {
  const { themePreference, setThemePreference, setHasSeenOnboarding } = useUserProfileStore();
  const queryClient = useQueryClient();
  const { data: analyses } = useAnalyses();
  const user = useAuthStore((s) => s.user);

  // Developer section state
  const [devExpanded, setDevExpanded] = useState(false);
  const [themeExpanded, setThemeExpanded] = useState(false);
  const [aboutExpanded, setAboutExpanded] = useState(false);
  const [healthResult, setHealthResult] = useState<string | null>(null);
  const [healthLoading, setHealthLoading] = useState(false);
  const [modelInfoResult, setModelInfoResult] = useState<string | null>(null);
  const [modelInfoLoading, setModelInfoLoading] = useState(false);

  // Quick Stats Calculation
  const totalScans = analyses?.length || 0;
  const shapeCounts = analyses?.reduce((acc, curr) => {
    acc[curr.face_shape] = (acc[curr.face_shape] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  let mostCommonShape = '-';
  if (shapeCounts && Object.keys(shapeCounts).length > 0) {
    mostCommonShape = Object.entries(shapeCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
  }

  const handleTestConnection = async () => {
    setHealthLoading(true);
    setHealthResult(null);
    try {
      const data = await checkHealth();
      setHealthResult(JSON.stringify(data, null, 2));
    } catch (error: any) {
      setHealthResult(`Error: ${error.message}`);
    } finally {
      setHealthLoading(false);
    }
  };

  const handleFetchModelInfo = async () => {
    setModelInfoLoading(true);
    setModelInfoResult(null);
    try {
      const data = await fetchModelInfo();
      setModelInfoResult(JSON.stringify(data, null, 2));
    } catch (error: any) {
      setModelInfoResult(`Error: ${error.message}`);
    } finally {
      setModelInfoLoading(false);
    }
  };

  const handleClearHistory = () => {
    const performClear = async () => {
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      }
      try {
        const MAX_ITERATIONS = 50; // safety cap: 50 × 100 = 5000 records max
        for (let i = 0; i < MAX_ITERATIONS; i++) {
          const response = await historyApi.listHistory({ limit: 100 });
          if (response.results.length === 0) break;
          for (const item of response.results) {
            await historyApi.deleteHistoryItem(item.id);
          }
        }
        queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
        if (Platform.OS === 'web') {
          window.alert('All history has been cleared.');
        } else {
          Alert.alert('Done', 'All history has been cleared.');
        }
      } catch (error: any) {
        if (Platform.OS === 'web') {
          window.alert(error.message || 'Failed to clear history.');
        } else {
          Alert.alert('Error', error.message || 'Failed to clear history.');
        }
      }
    };

    if (Platform.OS === 'web') {
      const confirmed = window.confirm('This will permanently delete all saved analyses and their images. This action cannot be undone.');
      if (confirmed) {
        performClear();
      }
    } else {
      Alert.alert(
        'Clear All History',
        'This will permanently delete all saved analyses and their images. This action cannot be undone.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Clear All',
            style: 'destructive',
            onPress: performClear,
          },
        ]
      );
    }
  };

  const handleLogout = async () => {
    const { refreshToken, accessToken, clearSession } = useAuthStore.getState();
    try {
      if (refreshToken) {
        await authApi.logout({ refresh_token: refreshToken }, accessToken || undefined);
      }
    } catch (e) {
      console.warn('[profile] API logout failed, clearing local session anyway', e);
    } finally {
      await clearSession();
      router.replace('/login');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top']}>
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* Header */}
        <View className="flex-row items-center justify-between px-xl pt-md pb-lg">
          {/* spacer for centering */}
          <View className="w-8" />
          <Text className="font-manrope-bold text-h3 text-text-primary dark:text-surface">
            Profile
          </Text>
          <TouchableOpacity className="w-8 h-8 rounded-lg items-center justify-center border border-surface-muted dark:border-white/20">
            <Edit2 size={16} color={colors['accent']} />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View className="mx-xl mb-xl bg-accent-soft dark:bg-white/5 rounded-2xl p-md flex-row items-center shadow-sm">
          <View className="w-[72px] h-[72px] rounded-full bg-surface dark:bg-white/10 mr-md items-center justify-center overflow-hidden">
            <Image 
              source={{ uri: `https://api.dicebear.com/7.x/avataaars/png?seed=${encodeURIComponent(user?.email ?? 'default')}&backgroundColor=f0e6ff` }} 
              className="w-full h-full"
            />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-bold text-lg text-text-primary dark:text-surface">{user?.name ?? 'User'}</Text>
            <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70">{user?.email ?? '—'}</Text>
            <View className="flex-row items-center mt-xs">
              <Calendar size={14} color={colors['text-secondary']} />
              <Text className="font-manrope text-xs text-text-secondary dark:text-surface/70 ml-xs">Joined {user?.created_at ? new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</Text>
            </View>
          </View>
        </View>

        {/* Quick Stats */}
        <Text className="font-manrope-bold text-lg text-text-primary dark:text-surface mx-xl mb-md">Quick Stats</Text>
        <View className="flex-row gap-md mx-xl mb-xl">
          <View className="flex-1 bg-surface dark:bg-dark-surface rounded-2xl p-md items-center border border-surface-muted dark:border-white/10 shadow-sm">
            <Activity size={24} color={colors['accent']} className="mb-sm" />
            <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70 mb-xs">Total Scans</Text>
            <Text className="font-manrope-bold text-xl text-text-primary dark:text-surface">{totalScans}</Text>
          </View>
          <View className="flex-1 bg-surface dark:bg-dark-surface rounded-2xl p-md items-center border border-surface-muted dark:border-white/10 shadow-sm">
            <PieChart size={24} color={colors['accent']} className="mb-sm" />
            <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70 mb-xs">Common Shape</Text>
            <Text className="font-manrope-bold text-xl text-text-primary dark:text-surface">{mostCommonShape}</Text>
          </View>
        </View>

        {/* Settings List */}
        <Text className="font-manrope-bold text-lg text-text-primary dark:text-surface mx-xl mb-md">Settings</Text>
        <View className="mx-xl mb-xl bg-surface dark:bg-dark-surface rounded-2xl shadow-sm border border-surface-muted dark:border-white/10 overflow-hidden">
          
          {/* Appearance Row */}
          <TouchableOpacity 
            className="flex-row items-center p-md border-b border-surface-muted dark:border-white/10"
            onPress={() => setThemeExpanded(!themeExpanded)}
          >
            <View className="w-10 h-10 rounded-full bg-accent-soft dark:bg-white/10 items-center justify-center mr-md">
              <Palette size={20} color={colors['accent']} />
            </View>
            <Text className="flex-1 font-manrope-semibold text-body text-text-primary dark:text-surface">Appearance</Text>
            {themeExpanded ? <ChevronDown size={20} color={colors['text-secondary']} /> : <ChevronRight size={20} color={colors['text-secondary']} />}
          </TouchableOpacity>
          {themeExpanded && (
            <View className="bg-background dark:bg-dark-background p-md border-b border-surface-muted dark:border-white/10">
              <View className="flex-row gap-sm">
                {themeOptions.map((opt) => (
                  <TouchableOpacity
                    key={opt.value}
                    onPress={() => setThemePreference(opt.value)}
                    className={`flex-1 flex-row items-center justify-center gap-2 py-sm rounded-lg border ${
                      themePreference === opt.value
                        ? 'border-accent bg-accent-soft dark:bg-accent/20'
                        : 'border-surface-muted dark:border-white/20 bg-transparent'
                    }`}
                  >
                    {opt.icon}
                    <Text className={`font-manrope-semibold text-sm ${themePreference === opt.value ? 'text-accent' : 'text-text-secondary dark:text-surface/70'}`}>
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {/* Clear History Row */}
          <TouchableOpacity 
            className="flex-row items-center p-md border-b border-surface-muted dark:border-white/10"
            onPress={handleClearHistory}
          >
            <View className="w-10 h-10 rounded-full bg-accent-soft dark:bg-white/10 items-center justify-center mr-md">
              <Trash2 size={20} color={colors['accent']} />
            </View>
            <Text className="flex-1 font-manrope-semibold text-body text-text-primary dark:text-surface">Clear All History</Text>
            <ChevronRight size={20} color={colors['text-secondary']} />
          </TouchableOpacity>

          {/* Advanced / Developer Row */}
          <TouchableOpacity 
            className="flex-row items-center p-md border-b border-surface-muted dark:border-white/10"
            onPress={() => setDevExpanded(!devExpanded)}
          >
            <View className="w-10 h-10 rounded-full bg-accent-soft dark:bg-white/10 items-center justify-center mr-md">
              <Server size={20} color={colors['accent']} />
            </View>
            <Text className="flex-1 font-manrope-semibold text-body text-text-primary dark:text-surface">Advanced</Text>
            {devExpanded ? <ChevronDown size={20} color={colors['text-secondary']} /> : <ChevronRight size={20} color={colors['text-secondary']} />}
          </TouchableOpacity>
          {devExpanded && (
            <View className="bg-background dark:bg-dark-background p-md border-b border-surface-muted dark:border-white/10">
              <Text className="font-manrope-semibold text-caption text-text-secondary dark:text-surface/70 mb-xs">API Base URL</Text>
              <View className="bg-surface dark:bg-dark-surface rounded-lg p-sm border border-surface-muted dark:border-white/10 mb-md">
                <Text className="font-manrope text-sm text-text-primary dark:text-surface" selectable>{config.API_BASE_URL}</Text>
              </View>

              <TouchableOpacity
                onPress={handleTestConnection}
                disabled={healthLoading}
                className="flex-row items-center gap-sm mb-sm bg-accent-soft dark:bg-accent/20 rounded-lg px-md py-sm"
              >
                <Wifi size={16} color={colors['accent']} />
                <Text className="font-manrope-semibold text-sm text-accent">
                  {healthLoading ? 'Testing…' : 'Test Connection (/health)'}
                </Text>
              </TouchableOpacity>
              {healthResult && (
                <View className="bg-surface dark:bg-dark-surface rounded-lg p-sm mb-md border border-surface-muted dark:border-white/10">
                  <Text className="font-manrope text-xs text-text-primary dark:text-surface" selectable>{healthResult}</Text>
                </View>
              )}

              <TouchableOpacity
                onPress={handleFetchModelInfo}
                disabled={modelInfoLoading}
                className="flex-row items-center gap-sm mb-sm bg-accent-soft dark:bg-accent/20 rounded-lg px-md py-sm"
              >
                <Info size={16} color={colors['accent']} />
                <Text className="font-manrope-semibold text-sm text-accent">
                  {modelInfoLoading ? 'Loading…' : 'Fetch Model Info (/model-info)'}
                </Text>
              </TouchableOpacity>
              {modelInfoResult && (
                <View className="bg-surface dark:bg-dark-surface rounded-lg p-sm mb-md border border-surface-muted dark:border-white/10">
                  <Text className="font-manrope text-xs text-text-primary dark:text-surface" selectable>{modelInfoResult}</Text>
                </View>
              )}

              <TouchableOpacity
                onPress={() => {
                  setHasSeenOnboarding(false);
                  Alert.alert('Onboarding Reset', 'Restart the app to see onboarding again.');
                }}
                className="flex-row items-center gap-sm mt-sm bg-surface-muted dark:bg-white/10 rounded-lg px-md py-sm"
              >
                <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70">Reset Onboarding Flag</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* About Row */}
          <TouchableOpacity 
            className="flex-row items-center p-md"
            onPress={() => setAboutExpanded(!aboutExpanded)}
          >
            <View className="w-10 h-10 rounded-full bg-accent-soft dark:bg-white/10 items-center justify-center mr-md">
              <Info size={20} color={colors['accent']} />
            </View>
            <Text className="flex-1 font-manrope-semibold text-body text-text-primary dark:text-surface">About FaceForm</Text>
            {aboutExpanded ? <ChevronDown size={20} color={colors['text-secondary']} /> : <ChevronRight size={20} color={colors['text-secondary']} />}
          </TouchableOpacity>
          {aboutExpanded && (
            <View className="bg-background dark:bg-dark-background p-md border-t border-surface-muted dark:border-white/10">
              <View className="flex-row justify-between items-center mb-sm">
                <Text className="font-manrope-semibold text-body text-text-primary dark:text-surface">FaceForm AI</Text>
                <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70">v1.0.0</Text>
              </View>
              <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70 leading-5 mb-sm">
                The original project proposal listed "Diamond" as one of the five face shape classes. The trained model uses "Oblong" instead, due to dataset availability.
              </Text>
              <Text className="font-manrope text-sm text-text-secondary dark:text-surface/70 leading-5">
                This is a university prototype, not a professional styling service. Results are AI-generated estimates and should be treated as starting points for personal styling exploration.
              </Text>
            </View>
          )}

        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          className="mx-xl mb-xl flex-row items-center justify-center p-md rounded-2xl border border-danger/30 bg-danger/5"
          onPress={handleLogout}
        >
          <LogOut size={20} color={colors['danger']} className="mr-sm" />
          <Text className="font-manrope-semibold text-body text-danger">Logout</Text>
        </TouchableOpacity>

        <PrototypeBanner />

      </ScrollView>
    </SafeAreaView>
  );
}
