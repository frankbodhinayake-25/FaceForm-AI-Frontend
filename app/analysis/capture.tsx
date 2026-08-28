import React, { useState } from 'react';
import { View, Text, Linking, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Camera, Image as ImageIcon, ArrowLeft } from 'lucide-react-native';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { ImagePreviewCard } from '@/components/ui/ImagePreviewCard';
import { useImagePicker, ImagePickerError } from '@/hooks/useImagePicker';
import { useAnalysisSessionStore } from '@/stores/analysisSessionStore';
import { colors } from '@/constants/theme';

export default function CaptureScreen() {
  const { takePhoto, pickFromGallery } = useImagePicker();
  const { imageUri, setImageUri } = useAnalysisSessionStore();
  const [permissionDenied, setPermissionDenied] = useState(false);

  const handleCapture = async (type: 'camera' | 'gallery') => {
    try {
      setPermissionDenied(false);
      const uri = type === 'camera' ? await takePhoto() : await pickFromGallery();
      setImageUri(uri);
    } catch (error: any) {
      if (error.message === ImagePickerError.PERMISSION_DENIED) {
        setPermissionDenied(true);
      }
    }
  };

  if (permissionDenied) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background p-xl">
        <EmptyState
          icon={<Camera size={48} color={colors['text-secondary']} />}
          title="Permission Required"
          subtitle="We need access to your camera or photo library to analyze your face shape."
          actionTitle="Open Settings"
          onAction={() => Linking.openSettings()}
        />
        <Button 
          title="Back" 
          variant="ghost"
          className="mt-lg"
          onPress={() => setPermissionDenied(false)} 
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background">
      {/* Header */}
      <View className="px-xl pt-md pb-sm">
        <TouchableOpacity
          onPress={() => router.back()}
          className="mb-lg p-xs"
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        >
          <ArrowLeft size={24} color={colors['text-primary']} />
        </TouchableOpacity>
        <Text className="font-manrope-semibold text-display text-text-primary dark:text-surface text-center">
          Select Image
        </Text>
        <Text className="font-manrope text-body text-text-secondary dark:text-surface/70 text-center mt-xs">
          Choose a photo to analyze{'\n'}your face shape
        </Text>
      </View>

      <View className="flex-1 px-xl justify-center">
        {!imageUri ? (
          <View className="gap-lg">
            {/* Camera Card */}
            <TouchableOpacity
              className="bg-accent-soft dark:bg-dark-surface rounded-2xl p-xl flex-row items-center"
              activeOpacity={0.7}
              onPress={() => handleCapture('camera')}
            >
              <View className="bg-accent rounded-xl p-md mr-lg">
                <Camera size={28} color="#FFFFFF" />
              </View>
              <View>
                <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface">
                  Camera
                </Text>
                <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70 mt-xs">
                  Take a new photo
                </Text>
              </View>
            </TouchableOpacity>

            {/* Gallery Card */}
            <TouchableOpacity
              className="bg-accent-soft dark:bg-dark-surface rounded-2xl p-xl flex-row items-center"
              activeOpacity={0.7}
              onPress={() => handleCapture('gallery')}
            >
              <View className="bg-accent rounded-xl p-md mr-lg">
                <ImageIcon size={28} color="#FFFFFF" />
              </View>
              <View>
                <Text className="font-manrope-semibold text-title text-text-primary dark:text-surface">
                  Gallery
                </Text>
                <Text className="font-manrope text-caption text-text-secondary dark:text-surface/70 mt-xs">
                  Choose from gallery
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View className="flex-1 justify-center">
            <ImagePreviewCard 
              imageUri={imageUri} 
              onRetake={() => setImageUri(null)} 
              className="h-96 w-full"
            />
          </View>
        )}
      </View>
      
      {/* Bottom actions — only visible when image selected */}
      {imageUri && (
        <View className="gap-md px-xl pb-xl">
          <Button 
            title="Next: Review" 
            onPress={() => router.push('/analysis/review')} 
            disabled={!imageUri}
          />
          <Button 
            title="Cancel" 
            variant="ghost"
            onPress={() => {
              setImageUri(null);
              router.dismissAll();
            }} 
          />
        </View>
      )}
    </SafeAreaView>
  );
}

