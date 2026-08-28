import { config } from '@/constants/config';
import { useAuthStore } from '@/stores/authStore';
import { RefreshTokenResponseSchema } from './types';
import { Platform } from 'react-native';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function handleResponseError(response: Response): Promise<Error> {
  let errorMessage = `HTTP error! status: ${response.status}`;
  try {
    const text = await response.text();
    console.log(`[DEBUG] HTTP ${response.status} Error Response Body:`, text);
    try {
      const errorData = JSON.parse(text);
      if (errorData.detail) {
        errorMessage = typeof errorData.detail === 'string'
          ? errorData.detail
          : JSON.stringify(errorData.detail);
      } else {
        errorMessage = JSON.stringify(errorData);
      }
    } catch (e) {
      errorMessage = text; // fallback to text if not JSON
    }
  } catch (e) {
    // Fallback if not JSON
  }
  return new ApiError(response.status, errorMessage);
}

/**
 * Robust fetch wrapper that handles:
 * - Configurable timeouts (longer for uploads)
 * - Automatic token refresh on 401
 * - Clean AbortController management (no signal reuse)
 * - Comprehensive logging for debugging mobile issues
 *
 * @param timeoutMs - Override the default timeout (e.g., 90_000 for uploads)
 */
export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs?: number
): Promise<Response> {
  const effectiveTimeout = timeoutMs ?? config.REQUEST_TIMEOUT_MS;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), effectiveTimeout);

  // Log every outgoing request on native so we can debug Expo Go issues
  console.log(
    `[fetchWithTimeout] ${options.method ?? 'GET'} ${url} ` +
    `(timeout=${effectiveTimeout}ms, platform=${Platform.OS})`
  );

  try {
    const { accessToken, refreshToken, user, setSession, clearSession } = useAuthStore.getState();

    // Prepare headers
    const headers = { ...options.headers } as Record<string, string>;
    if (accessToken && !headers['Authorization']) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
      signal: controller.signal,
    });

    // Clear the timeout as soon as we get a response
    clearTimeout(id);

    const isRefreshRequest = url.endsWith('/auth/refresh');

    if (response.status === 401 && !isRefreshRequest && refreshToken && user) {
      console.log('[client] 401 received, attempting silent token refresh...');
      try {
        // Use a fresh AbortController for the refresh request
        const refreshController = new AbortController();
        const refreshTimerId = setTimeout(() => refreshController.abort(), 15_000);

        const refreshResponse = await fetch(`${config.API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          body: JSON.stringify({ refresh_token: refreshToken }),
          signal: refreshController.signal,
        });

        clearTimeout(refreshTimerId);

        if (refreshResponse.ok) {
          const data = await refreshResponse.json();
          const parsed = RefreshTokenResponseSchema.parse(data);
          
          // Update store with new session tokens
          await setSession(parsed, user);

          console.log('[client] Silent refresh succeeded. Retrying original request...');

          // Use a NEW AbortController for the retry — never reuse a spent signal
          const retryController = new AbortController();
          const retryTimerId = setTimeout(() => retryController.abort(), effectiveTimeout);

          const retryHeaders = { ...headers };
          retryHeaders['Authorization'] = `Bearer ${parsed.access_token}`;

          const retryResponse = await fetch(url, {
            ...options,
            headers: retryHeaders,
            signal: retryController.signal,
          });

          clearTimeout(retryTimerId);

          if (!retryResponse.ok) {
            throw await handleResponseError(retryResponse);
          }

          return retryResponse;
        } else {
          console.error(`[client] Silent refresh failed with status ${refreshResponse.status}`);
        }
      } catch (refreshError) {
        console.error('[client] Silent refresh failed with error', refreshError);
      }

      // If refresh failed or retried request failed, clear session and propagate 401
      console.log('[client] Session expired, clearing credentials...');
      await clearSession();
      throw new ApiError(401, 'Session expired. Please log in again.');
    }

    if (!response.ok) {
      throw await handleResponseError(response);
    }

    return response;
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.error(`[fetchWithTimeout] Request TIMED OUT after ${effectiveTimeout}ms: ${url}`);
      throw new Error(
        `Request timed out after ${Math.round(effectiveTimeout / 1000)}s. ` +
        'Make sure the backend server is running and reachable from your device.'
      );
    }
    // Log the raw error for debugging
    console.error(`[fetchWithTimeout] Fetch failed for ${url}:`, error?.message ?? error);
    throw error;
  } finally {
    clearTimeout(id);
  }
}
