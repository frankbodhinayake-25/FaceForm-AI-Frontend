import * as ImagePicker from 'expo-image-picker';
import { compressImage } from '@/utils/imageCompression';
import * as Haptics from 'expo-haptics';

export enum ImagePickerError {
  PERMISSION_DENIED = 'PERMISSION_DENIED',
  CANCELLED = 'CANCELLED',
  UNKNOWN = 'UNKNOWN',
}

export function useImagePicker() {
  
  const handleResult = async (result: ImagePicker.ImagePickerResult) => {
    if (result.canceled) {
      throw new Error(ImagePickerError.CANCELLED);
    }
    if (result.assets && result.assets.length > 0) {
      const uri = result.assets[0].uri;
      const compressedUri = await compressImage(uri);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      return compressedUri;
    }
    
    throw new Error(ImagePickerError.UNKNOWN);
  };

  const takePhoto = async (): Promise<string> => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    
    if (status !== 'granted') {
      throw new Error(ImagePickerError.PERMISSION_DENIED);
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1, // We compress later
    });

    return handleResult(result);
  };

  const pickFromGallery = async (): Promise<string> => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      throw new Error(ImagePickerError.PERMISSION_DENIED);
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [3, 4],
      quality: 1, // We compress later
    });

    return handleResult(result);
  };

  return {
    takePhoto,
    pickFromGallery,
  };
}
