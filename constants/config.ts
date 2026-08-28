import { Platform } from 'react-native';
import Constants from 'expo-constants';

/**
 * App configuration — reads environment variables set in .env
 */

const getApiBaseUrl = (): string => {
  let url = '';
  if (process.env.EXPO_PUBLIC_API_URL) {
    url = process.env.EXPO_PUBLIC_API_URL;
  } else if (Platform.OS === 'web') {
    url = 'http://localhost:8000';
  } else {
    const hostUri = Constants.expoConfig?.hostUri;
    if (hostUri) {
      const host = hostUri.split(':')[0];
      url = `http://${host}:8000`;
    } else {
      console.warn(
        "Warning: Constants.expoConfig?.hostUri is not available. Falling back to http://localhost:8000. " +
        "Native physical devices will not be able to connect to the backend server."
      );
      url = 'http://localhost:8000';
    }
  }

  // Strip trailing slash if present to avoid double-slashes in endpoint construction
  return url.endsWith('/') ? url.slice(0, -1) : url;
};

export const config = {
  API_BASE_URL: getApiBaseUrl(),
  /** Default request timeout for normal API calls (login, history, etc.) */
  REQUEST_TIMEOUT_MS: 30_000,
  /** Extended timeout for image upload + ML inference (mobile Wi-Fi can be slow) */
  UPLOAD_TIMEOUT_MS: 90_000,
  MAX_UPLOAD_SIZE_BYTES: 10 * 1024 * 1024, // 10MB — matches backend limit
} as const;
