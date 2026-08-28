import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, View } from 'react-native';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { colors } from '@/constants/theme';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  title,
  variant = 'primary',
  loading = false,
  icon,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const isGhost = variant === 'ghost';
  
  return (
    <TouchableOpacity
      className={twMerge(
        'flex-row items-center justify-center rounded-xl px-lg py-md active:opacity-80 min-h-[56px]',
        variant === 'primary' && 'bg-accent',
        variant === 'secondary' && 'bg-surface-muted dark:bg-dark-surface',
        variant === 'destructive' && 'bg-danger',
        isGhost && 'bg-transparent py-sm px-sm min-h-[44px] min-w-[44px]',
        (disabled || loading) && 'opacity-50',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={isGhost ? colors.accent : '#FFFFFF'}
          size="small"
        />
      ) : (
        <View className="flex-row items-center justify-center gap-sm">
          {icon}
          <Text
            className={twMerge(
              'font-manrope-semibold text-body',
              variant === 'primary' && 'text-surface',
              variant === 'secondary' && 'text-text-primary dark:text-surface',
              variant === 'destructive' && 'text-surface',
              isGhost && 'text-accent'
            )}
          >
            {title}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
