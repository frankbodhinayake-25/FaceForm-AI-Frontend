import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Ellipse, Rect } from 'react-native-svg';
import type { FaceShape } from '@/constants/faceShapes';

export interface FaceShapeIconProps {
  shape: FaceShape;
  size?: number;
  color?: string;
}

export function FaceShapeIcon({ shape, size = 40, color = '#221F1B' }: FaceShapeIconProps) {
  const strokeWidth = 2;

  // Simple programmatic SVGs matching the "line-drawn face-outline" aesthetic
  const renderShape = () => {
    switch (shape) {
      case 'Heart':
        return (
          <Path
            d="M 10 10 Q 20 5 30 10 Q 40 25 20 35 Q 0 25 10 10 Z"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        );
      case 'Oblong':
        return (
          <Rect
            x="8"
            y="4"
            width="24"
            height="32"
            rx="10"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
          />
        );
      case 'Oval':
        return (
          <Ellipse
            cx="20"
            cy="20"
            rx="12"
            ry="16"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
          />
        );
      case 'Round':
        return (
          <Ellipse
            cx="20"
            cy="20"
            rx="14"
            ry="14"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
          />
        );
      case 'Square':
        return (
          <Rect
            x="8"
            y="8"
            width="24"
            height="24"
            rx="4"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
          />
        );
    }
  };

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox="0 0 40 40">
        {renderShape()}
      </Svg>
    </View>
  );
}
