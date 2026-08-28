import React from 'react';
import { View, Text } from 'react-native';
import { Button } from './Button';

export interface EmptyStateProps {
  icon: React.ReactElement;
  title: string;
  subtitle?: string;
  actionTitle?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  subtitle,
  actionTitle,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center p-xl gap-md">
      <View className="mb-sm opacity-80">
        {icon}
      </View>
      <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface text-center">
        {title}
      </Text>
      {subtitle && (
        <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center mb-lg">
          {subtitle}
        </Text>
      )}
      {actionTitle && onAction && (
        <Button title={actionTitle} onPress={onAction} />
      )}
    </View>
  );
}
