import { config } from '@/constants/config';
import { fetchWithTimeout } from './client';
import { ModelInfoResponse } from './types';

export async function fetchModelInfo(): Promise<ModelInfoResponse> {
  const url = `${config.API_BASE_URL}/model-info`;
  
  const response = await fetchWithTimeout(url);
  const data = await response.json();
  
  return data as ModelInfoResponse;
}
