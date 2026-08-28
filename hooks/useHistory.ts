import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { config } from '@/constants/config';
import * as historyApi from '@/services/api/history';
import type { AnalysisHistoryItem, AnalyzeResponse } from '@/services/api/types';

export const HISTORY_QUERY_KEY = ['history'];

// ---------------------------------------------------------------------------
// SavedAnalysis — backward-compatible shape consumed by HistoryListItem,
// history/[id] detail page, and profile stats. We map from the backend's
// AnalysisHistoryItem to keep every downstream consumer working untouched.
// ---------------------------------------------------------------------------
export interface SavedAnalysis {
  id: string;
  created_at: string;
  image_uri: string;
  face_shape: string;
  confidence: number;
  low_confidence: boolean;
  response_json: AnalyzeResponse;
}

function mapHistoryItem(item: AnalysisHistoryItem): SavedAnalysis {
  const image_uri = item.image_filename
    ? `${config.API_BASE_URL}/static/uploads/${item.image_filename}`
    : '';

  return {
    id: item.id,
    created_at: item.created_at,
    image_uri,
    face_shape: item.face_shape,
    confidence: item.confidence,
    low_confidence: item.low_confidence,
    response_json: {
      face_shape: item.face_shape as AnalyzeResponse['face_shape'],
      confidence: item.confidence,
      low_confidence: item.low_confidence,
      probabilities: item.probabilities,
      recommendations: item.recommendations,
      faces_detected: item.faces_detected,
      model_name: item.model_name,
      image_filename: item.image_filename ?? undefined,
    },
  };
}

export function useAnalyses() {
  return useQuery({
    queryKey: HISTORY_QUERY_KEY,
    queryFn: async (): Promise<SavedAnalysis[]> => {
      const response = await historyApi.listHistory({ limit: 100 });
      return response.results.map(mapHistoryItem);
    },
  });
}

export function useAnalysis(id: string) {
  return useQuery({
    queryKey: [...HISTORY_QUERY_KEY, id],
    queryFn: async (): Promise<SavedAnalysis | null> => {
      const item = await historyApi.getHistoryItem(id);
      return mapHistoryItem(item);
    },
    enabled: !!id,
  });
}

export function useDeleteAnalysis() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => historyApi.deleteHistoryItem(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
    },
  });
}
