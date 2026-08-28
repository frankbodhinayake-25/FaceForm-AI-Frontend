import { config } from '@/constants/config';
import { fetchWithTimeout, ApiError } from './client';
import { AnalyzeResponse, AnalyzeResponseSchema } from './types';

import { Platform } from 'react-native';

export async function analyzeImage(imageUri: string): Promise<AnalyzeResponse> {
  console.log('--- START ANALYZE IMAGE ---');
  console.log(`[analyzeImage] imageUri: ${imageUri}`);
  console.log(`[analyzeImage] API_BASE_URL resolved to: ${config.API_BASE_URL}`);
  console.log(`[analyzeImage] Platform: ${Platform.OS}`);
  
  const url = `${config.API_BASE_URL}/analyze`;
  
  const formData = new FormData();
  
  // Extract filename and determine type for native fallback
  const filename = imageUri.split('/').pop() || 'photo.jpg';
  const match = /\.(\w+)$/.exec(filename);
  const ext = match ? match[1].toLowerCase() : 'jpeg';
  const type = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;

  try {
    if (Platform.OS === 'web') {
      console.log(`[analyzeImage] Web platform: fetching blob from URI...`);
      // Web: blob: URIs need to be fetched into a real Blob before appending
      const response = await fetch(imageUri);
      const blob = await response.blob();
      formData.append('file', blob, 'photo.jpg');
      console.log(`[analyzeImage] Appended Blob to FormData`);
    } else {
      console.log(`[analyzeImage] Native platform: using RN file object shape`);
      // Native (iOS/Android): RN's FormData polyfill expects this exact shape
      const fileObj = {
        uri: imageUri,
        name: filename,
        type: type
      };
      
      console.log(`[analyzeImage] File object:`, JSON.stringify(fileObj));
      formData.append('file', fileObj as any);
    }

    // Use the extended UPLOAD_TIMEOUT_MS for image analysis
    // This is critical on mobile where Wi-Fi upload + ML inference can be slow
    const response = await fetchWithTimeout(
      url,
      {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
          // DO NOT set 'Content-Type' — FormData sets it automatically with the
          // correct multipart boundary. Setting it manually breaks the upload.
        },
      },
      config.UPLOAD_TIMEOUT_MS // 90 seconds for upload + inference
    );

    const data = await response.json();
    console.log(`[analyzeImage] Response received, parsing...`);
    return AnalyzeResponseSchema.parse(data);
  } catch (error: any) {
    console.error('[analyzeImage] Error during analysis:', error?.message ?? error);

    // If it's our ApiError, just rethrow it for the hook to catch
    if (error instanceof ApiError) {
      throw error;
    }
    
    // Provide a more descriptive network error message for mobile users
    const msg = error?.message || '';
    if (msg.includes('timed out') || msg.includes('abort')) {
      throw new Error(
        'The request took too long. Please check that the backend server is ' +
        'running and your phone is on the same Wi-Fi network.'
      );
    }

    if (msg.includes('Network request failed') || msg.includes('Failed to fetch')) {
      throw new Error(
        `Cannot reach the server at ${config.API_BASE_URL}. ` +
        'Please ensure the backend is running and your phone can reach this address.'
      );
    }

    throw new Error(msg || 'Network error — could not complete the analysis.');
  }
}
