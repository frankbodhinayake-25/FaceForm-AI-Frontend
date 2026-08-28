import React from 'react';
import { View, Text } from 'react-native';
import { twMerge } from 'tailwind-merge';

export interface ChipProps {
  label: string;
  variant?: 'default' | 'accent';
  icon?: React.ReactNode;
  className?: string;
}

export function Chip({ label, variant = 'default', icon, className }: ChipProps) {
  return (
    <View
      className={twMerge(
        'flex-row items-center self-start rounded-full px-md py-xs gap-xs',
        variant === 'default' && 'bg-surface-muted dark:bg-dark-surface',
        variant === 'accent' && 'bg-accent-soft dark:bg-accent/20',
        className
      )}
    >
      {icon}
      <Text
        className={twMerge(
          'font-manrope-medium text-caption',
          variant === 'default' && 'text-text-secondary dark:text-surface/70',
          variant === 'accent' && 'text-accent dark:text-accent-soft'
        )}
      >
        {label}
      </Text>
    </View>
  );
}
