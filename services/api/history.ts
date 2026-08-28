import { config } from '@/constants/config';
import { fetchWithTimeout } from './client';
import {
  AnalysisHistoryItemSchema,
  AnalysisHistoryResponseSchema,
  AnalyzeResponse,
  type AnalysisHistoryItem,
  type AnalysisHistoryResponse,
} from './types';

/**
 * Backend-owned history API.
 * Every call goes through fetchWithTimeout which attaches the auth header
 * and handles silent token refresh automatically (Phase 2).
 */

export async function listHistory(
  params: { limit?: number; skip?: number } = {}
): Promise<AnalysisHistoryResponse> {
  const query = new URLSearchParams();
  if (params.limit !== undefined) query.set('limit', String(params.limit));
  if (params.skip !== undefined) query.set('skip', String(params.skip));

  const qs = query.toString();
  const url = `${config.API_BASE_URL}/history${qs ? `?${qs}` : ''}`;

  const response = await fetchWithTimeout(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const data = await response.json();
  return AnalysisHistoryResponseSchema.parse(data);
}

export async function getHistoryItem(id: string): Promise<AnalysisHistoryItem> {
  const url = `${config.API_BASE_URL}/history/${id}`;

  const response = await fetchWithTimeout(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const data = await response.json();
  return AnalysisHistoryItemSchema.parse(data);
}

export async function deleteHistoryItem(id: string): Promise<{ deleted: boolean; id: string }> {
  const url = `${config.API_BASE_URL}/history/${id}`;

  const response = await fetchWithTimeout(url, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });

  return response.json();
}

/**
 * Save an analysis result to the user's history.
 * Matches the backend's SaveHistoryRequest shape exactly.
 */
export async function saveHistoryItem(analysis: AnalyzeResponse): Promise<AnalysisHistoryItem> {
  const url = `${config.API_BASE_URL}/history`;

  const body = {
    face_shape: analysis.face_shape,
    confidence: analysis.confidence,
    low_confidence: analysis.low_confidence,
    probabilities: analysis.probabilities,
    recommendations: analysis.recommendations,
    faces_detected: analysis.faces_detected,
    model_name: analysis.model_name,
    image_filename: analysis.image_filename ?? null,
  };

  const response = await fetchWithTimeout(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = await response.json();
  return AnalysisHistoryItemSchema.parse(data);
}
