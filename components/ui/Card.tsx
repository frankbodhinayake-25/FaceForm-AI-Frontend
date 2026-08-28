import React from 'react';
import { View, ViewProps } from 'react-native';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      className={twMerge(
        'bg-surface dark:bg-dark-surface rounded-2xl p-lg border border-border/50 shadow-sm',
        className
      )}
      {...props}
    >
      {children}
    </View>
  );
}
