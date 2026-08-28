import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { colors } from '@/constants/theme';
import * as authApi from '@/services/api/auth';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [gender, setGender] = useState<'male' | 'female' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');
    
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    
    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    
    if (trimmedName.length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    
    if (!gender) {
      setError('Please select your gender.');
      return;
    }
    
    if (!agreed) {
      setError('Please agree to the Terms & Conditions.');
      return;
    }

    setLoading(true);
    try {
      await authApi.register({
        name: trimmedName,
        email: trimmedEmail,
        password: password,
        gender: gender,
      });
      
      router.replace('/register/success');
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.');
    } finally {
      setLoading(false);
    }
  };

  const InputLabel = ({ icon, text }: { icon: React.ReactNode, text: string }) => (
    <View className="flex-row items-center mb-xs px-xs">
      {icon}
      <Text className="font-manrope text-body text-text-primary dark:text-surface ml-xs">
        {text}
      </Text>
    </View>
  );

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
          <View className="items-center mb-xl">
            <Text className="font-manrope-bold text-display text-text-primary dark:text-surface mb-xs">
              Create Account
            </Text>
            <Text className="font-manrope text-body text-text-secondary dark:text-surface/70">
              Let's get started!
            </Text>
          </View>

          {/* Form Area */}
          <View className="gap-md mb-xl">
            {/* Full Name Input */}
            <View>
              <InputLabel icon={<User size={18} color={colors['text-secondary']} />} text="Full Name" />
              <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
                <TextInput
                  className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                  placeholder="Enter your full name"
                  placeholderTextColor={colors['text-secondary']}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                />
              </View>
            </View>

            {/* Email Input */}
            <View>
              <InputLabel icon={<Mail size={18} color={colors['text-secondary']} />} text="Email" />
              <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
                <TextInput
                  className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                  placeholder="Enter your email"
                  placeholderTextColor={colors['text-secondary']}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View>
              <InputLabel icon={<Lock size={18} color={colors['text-secondary']} />} text="Password" />
              <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
                <TextInput
                  className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                  placeholder="Create a password"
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
            </View>

            {/* Confirm Password Input */}
            <View>
              <InputLabel icon={<Lock size={18} color={colors['text-secondary']} />} text="Confirm Password" />
              <View className="bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/10 rounded-2xl flex-row items-center px-lg h-14 shadow-sm">
                <TextInput
                  className="flex-1 font-manrope text-body text-text-primary dark:text-surface"
                  placeholder="Confirm your password"
                  placeholderTextColor={colors['text-secondary']}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="p-xs"
                >
                  {showConfirmPassword ? (
                    <Eye size={20} color={colors['text-secondary']} />
                  ) : (
                    <EyeOff size={20} color={colors['text-secondary']} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Gender Selector */}
            <View>
              <InputLabel icon={<User size={18} color={colors['text-secondary']} />} text="Gender" />
              <View className="flex-row gap-sm">
                <TouchableOpacity
                  onPress={() => setGender('male')}
                  className={`flex-1 h-14 rounded-2xl items-center justify-center border shadow-sm ${
                    gender === 'male'
                      ? 'border-accent bg-accent-soft dark:bg-accent/20'
                      : 'border-surface-muted dark:border-white/10 bg-surface dark:bg-dark-surface'
                  }`}
                  activeOpacity={0.7}
                >
                  <Text className={`font-manrope-semibold text-body ${
                    gender === 'male' ? 'text-accent' : 'text-text-secondary dark:text-surface/70'
                  }`}>Male</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setGender('female')}
                  className={`flex-1 h-14 rounded-2xl items-center justify-center border shadow-sm ${
                    gender === 'female'
                      ? 'border-accent bg-accent-soft dark:bg-accent/20'
                      : 'border-surface-muted dark:border-white/10 bg-surface dark:bg-dark-surface'
                  }`}
                  activeOpacity={0.7}
                >
                  <Text className={`font-manrope-semibold text-body ${
                    gender === 'female' ? 'text-accent' : 'text-text-secondary dark:text-surface/70'
                  }`}>Female</Text>
                </TouchableOpacity>
              </View>
            </View>

            {error ? (
              <Text className="font-manrope text-caption text-danger px-xs">{error}</Text>
            ) : null}

            {/* Terms Checkbox */}
            <TouchableOpacity 
              className="flex-row items-center mt-sm px-xs"
              onPress={() => setAgreed(!agreed)}
              activeOpacity={0.7}
            >
              <View className={`w-5 h-5 rounded flex items-center justify-center mr-md ${agreed ? 'bg-accent' : 'bg-surface dark:bg-dark-surface border border-surface-muted dark:border-white/20'}`}>
                {agreed && <Check size={14} color="#FFF" />}
              </View>
              <Text className="font-manrope text-body text-text-primary dark:text-surface">
                I agree to the <Text className="text-accent">Terms & Conditions</Text>
              </Text>
            </TouchableOpacity>
          </View>

          {/* Button */}
          <View className="mb-2xl pt-sm">
            <Button 
              title="Register" 
              onPress={handleRegister}
              loading={loading}
              className="shadow-md shadow-accent/20"
            />
          </View>

          {/* Footer Spacer */}
          <View className="flex-1 justify-end items-center pb-xl border-t border-surface-muted dark:border-white/10 pt-lg mt-auto">
            <View className="flex-row items-center">
              <Text className="font-manrope text-body text-text-secondary dark:text-surface/70">
                Already have an account?{' '}
              </Text>
              {/* @ts-ignore */}
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text className="font-manrope-bold text-body text-accent">
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
