import { config } from '@/constants/config';
import { fetchWithTimeout, ApiError } from './client';
import {
  TokenResponse,
  TokenResponseSchema,
  RefreshTokenResponse,
  RefreshTokenResponseSchema,
  LogoutResponse,
  LogoutResponseSchema,
  User,
  UserSchema,
} from './types';

export async function register(params: {
  name: string;
  email: string;
  password: string;
  gender: 'male' | 'female';
}): Promise<TokenResponse> {
  const url = `${config.API_BASE_URL}/auth/register`;
  try {
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(params),
    });
    const data = await response.json();
    return TokenResponseSchema.parse(data);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new Error(error.message || 'Registration failed');
  }
}

export async function login(params: {
  email: string;
  password: string;
}): Promise<TokenResponse> {
  const url = `${config.API_BASE_URL}/auth/login`;
  try {
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(params),
    });
    const data = await response.json();
    return TokenResponseSchema.parse(data);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new Error(error.message || 'Login failed');
  }
}

export async function refreshToken(params: {
  refresh_token: string;
}): Promise<RefreshTokenResponse> {
  const url = `${config.API_BASE_URL}/auth/refresh`;
  try {
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(params),
    });
    const data = await response.json();
    return RefreshTokenResponseSchema.parse(data);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new Error(error.message || 'Token refresh failed');
  }
}

export async function logout(params: {
  refresh_token: string;
}, accessToken?: string): Promise<LogoutResponse> {
  const url = `${config.API_BASE_URL}/auth/logout`;
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(params),
    });
    const data = await response.json();
    return LogoutResponseSchema.parse(data);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new Error(error.message || 'Logout failed');
  }
}

export async function getMe(accessToken?: string): Promise<User> {
  const url = `${config.API_BASE_URL}/auth/me`;
  try {
    const headers: Record<string, string> = {
      'Accept': 'application/json',
    };
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    const response = await fetchWithTimeout(url, {
      method: 'GET',
      headers,
    });
    const data = await response.json();
    return UserSchema.parse(data);
  } catch (error: any) {
    if (error instanceof ApiError) throw error;
    throw new Error(error.message || 'Failed to fetch user profile');
  }
}
