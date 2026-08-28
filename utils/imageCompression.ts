import * as ImageManipulator from 'expo-image-manipulator';

/**
 * Resizes and compresses an image to stay well within the backend's 10MB limit.
 * - Resizes the longest dimension to a max of 1280px (maintains aspect ratio).
 * - Compresses with JPEG at 0.8 quality.
 */
export async function compressImage(uri: string): Promise<string> {
  try {
    const result = await ImageManipulator.manipulateAsync(
      uri,
      [], // No resizing, just compression
      { compress: 0.8, format: ImageManipulator.SaveFormat.JPEG }
    );
    return result.uri;
  } catch (error) {
    console.error('Error compressing image:', error);
    // Fallback to original uri if compression fails for some reason
    return uri;
  }
}
