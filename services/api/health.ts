import { config } from '@/constants/config';
import { fetchWithTimeout } from './client';
import { HealthResponse, HealthResponseSchema } from './types';

export async function checkHealth(): Promise<HealthResponse> {
  const url = `${config.API_BASE_URL}/health`;
  
  const response = await fetchWithTimeout(url);
  const data = await response.json();
  
  // Validate at runtime
  return HealthResponseSchema.parse(data);
}
