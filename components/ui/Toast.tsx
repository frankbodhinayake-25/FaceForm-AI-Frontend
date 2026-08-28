import React from 'react';
import { View, Text } from 'react-native';
import { twMerge } from 'tailwind-merge';

export interface ToastProps {
  message: string;
  type?: 'info' | 'warning' | 'error';
  icon?: React.ReactNode;
}

export function Toast({ message, type = 'info', icon }: ToastProps) {
  return (
    <View
      className={twMerge(
        'flex-row items-center rounded-xl p-md gap-sm shadow-sm',
        type === 'info' && 'bg-surface dark:bg-dark-surface border border-border',
        type === 'warning' && 'bg-warning/10 border border-warning/30',
        type === 'error' && 'bg-danger/10 border border-danger/30'
      )}
    >
      {icon}
      <Text
        className={twMerge(
          'flex-1 font-manrope-medium text-caption',
          type === 'info' && 'text-text-primary dark:text-surface',
          type === 'warning' && 'text-warning dark:text-warning',
          type === 'error' && 'text-danger dark:text-danger'
        )}
      >
        {message}
      </Text>
    </View>
  );
}
