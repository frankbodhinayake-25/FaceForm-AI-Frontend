import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAnalyze } from '@/hooks/useAnalyze';
import { useAnalysisSessionStore } from '@/stores/analysisSessionStore';
import { ScanningAnimation } from '@/components/analysis/ScanningAnimation';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { ApiError } from '@/services/api/client';
import { WifiOff, UserX, AlertTriangle, ArrowLeft } from 'lucide-react-native';
import { colors } from '@/constants/theme';

function getErrorDisplay(error: Error | null) {
  if (!error) return null;

  const iconProps = { size: 48, color: '#6E665C' };

  if (error instanceof ApiError) {
    switch (error.status) {
      case 422:
        const isNoFace = error.message.toLowerCase().includes('no face');
        return {
          icon: isNoFace ? <UserX {...iconProps} /> : <AlertTriangle {...iconProps} />,
          title: isNoFace ? 'No Face Detected' : 'Validation Error',
          subtitle: isNoFace 
            ? 'Please try a clear, front-facing photo with good lighting.'
            : error.message,
          showRetake: true,
        };
      case 415:
        return {
          icon: <AlertTriangle {...iconProps} />,
          title: 'Unsupported Image',
          subtitle: 'Please choose a JPG or PNG image.',
          showRetake: true,
        };
      case 413:
        return {
          icon: <AlertTriangle {...iconProps} />,
          title: 'Image Too Large',
          subtitle: 'That image is too large — try a smaller photo.',
          showRetake: true,
        };
      case 400:
        return {
          icon: <AlertTriangle {...iconProps} />,
          title: 'Unreadable Image',
          subtitle: "Couldn't read that image — please try another.",
          showRetake: true,
        };
      case 500:
        return {
          icon: <AlertTriangle {...iconProps} />,
          title: 'Analysis Failed',
          subtitle: `Server Error (500): ${error.message}`,
          showRetake: true,
        };
      default:
        return {
          icon: <AlertTriangle {...iconProps} />,
          title: 'Something Went Wrong',
          subtitle: `Server returned an unexpected error (${error.status}).`,
          showRetake: true,
        };
    }
  }

  // Network error / timeout
  return {
    icon: <WifiOff {...iconProps} />,
    title: "Can't Reach the Server",
    subtitle: error.message || 'Check that the backend is running and your device is on the same network.',
    showRetake: true,
  };
}

export default function LoadingScreen() {
  const { imageUri, setResult } = useAnalysisSessionStore();
  const { mutate, isPending, error, isError } = useAnalyze();

  useEffect(() => {
    if (!imageUri) {
      router.replace('/analysis/capture');
    }
  }, [imageUri]);

  if (!imageUri) {
    return null;
  }

  useEffect(() => {
    if (imageUri) {
      mutate(imageUri, {
        onSuccess: (data) => {
          setResult(data);
          router.replace('/analysis/result');
        },
      });
    }
  }, []); // Fire once on mount

  const errorDisplay = getErrorDisplay(error);

  if (isError && errorDisplay) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background p-xl">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-lg p-xs"
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeft size={24} color={colors['text-primary']} />
        </TouchableOpacity>
        <EmptyState
          icon={errorDisplay.icon}
          title={errorDisplay.title}
          subtitle={errorDisplay.subtitle}
        />
        <View className="gap-md mt-xl">
          {errorDisplay.showRetake && (
            <Button
              title="Retake Photo"
              onPress={() => router.replace('/analysis/capture')}
            />
          )}
          <Button
            title="Try Again"
            variant="secondary"
            onPress={() => {
              if (imageUri) {
                mutate(imageUri, {
                  onSuccess: (data) => {
                    setResult(data);
                    router.replace('/analysis/result');
                  },
                });
              }
            }}
          />
          <Button
            title="Cancel"
            variant="ghost"
            onPress={() => router.dismissAll()}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      <ScanningAnimation />
    </SafeAreaView>
  );
}
