import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { colors } from '@/constants/theme';
import * as authApi from '@/services/api/auth';
import { useAuthStore } from '@/stores/authStore';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');
    
    const trimmedEmail = email.trim();
    
    if (!trimmedEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login({
        email: trimmedEmail,
        password: password,
      });
      
      const { setSession } = useAuthStore.getState();
      await setSession(
        {
          access_token: response.access_token,
          refresh_token: response.refresh_token,
        },
        response.user
      );
      
      router.replace('/(tabs)');
    } catch (err: any) {
      setError(err.message || 'An error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-xl" contentContainerStyle={{ flexGrow: 1 }}>
          {/* Header */}
          <View className="pt-md pb-xl">
            <TouchableOpacity
              onPress={() => router.back()}
              className="p-xs -ml-xs w-12"
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <ArrowLeft size={24} color={colors['text-primary']} />
            </TouchableOpacity>
          </View>

          {/* Title Area */}
          <View className="items-center mb-2xl">
            <Text className="font-manrope-bold text-display text-text-primary dark:text-surface mb-xs">
              Welcome Back!
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70">
              Login to continue
            </Text>
          </View>

          {/* Form Area */}
          <View className="gap-lg mb-xl">
            {/* Email Input */}
            <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
              <Mail size={20} color={colors['text-secondary']} className="mr-sm" />
              <TextInput
                className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                placeholder="Email"
                placeholderTextColor={colors['text-secondary']}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Password Input */}
            <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
              <Lock size={20} color={colors['text-secondary']} className="mr-sm" />
              <TextInput
                className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                placeholder="Password"
                placeholderTextColor={colors['text-secondary']}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                className="p-xs"
              >
                {showPassword ? (
                  <Eye size={20} color={colors['text-secondary']} />
                ) : (
                  <EyeOff size={20} color={colors['text-secondary']} />
                )}
              </TouchableOpacity>
            </View>

            {error ? (
              <Text className="font-manrope text-caption text-danger px-xs">{error}</Text>
            ) : null}

            {/* Forgot Password */}
            <TouchableOpacity className="items-end mt-xs">
              <Text className="font-manrope-semibold text-body text-accent">
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>

          {/* Buttons */}
          <View className="mb-2xl">
            <Button
              title="Login"
              onPress={handleLogin}
              loading={loading}
              className="shadow-md shadow-accent/20"
            />
          </View>

          {/* Footer Spacer */}
          <View className="flex-1 justify-end items-center pb-xl">
            <View className="flex-row items-center">
              <Text className="font-manrope text-body text-text-secondary dark:text-surface/70">
                Don't have an account?{' '}
              </Text>
              <TouchableOpacity onPress={() => router.push('/register' as any)}>
                <Text className="font-manrope-bold text-body text-accent">
                  Register
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
