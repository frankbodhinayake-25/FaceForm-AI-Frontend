import React from 'react';
import { Users } from 'lucide-react-native';
import { Chip } from '@/components/ui/Chip';

export interface FacesDetectedBadgeProps {
  count: number;
}

export function FacesDetectedBadge({ count }: FacesDetectedBadgeProps) {
  // If no faces or 1 face, we can just show "1 Face" or "Faces: 1"
  // The design might just want us to reassure the user.
  const label = count === 1 ? '1 Face Detected' : `${count} Faces Detected`;

  return (
    <Chip
      label={label}
      icon={<Users size={14} color="#5C5C5C" />}
      variant="default"
    />
  );
}
