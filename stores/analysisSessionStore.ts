// stores/analysisSessionStore.ts
// In-progress flow state: image uri + API response
import { create } from 'zustand';
import { AnalyzeResponse } from '@/services/api/types';

interface AnalysisSessionState {
  imageUri: string | null;
  result: AnalyzeResponse | null;
  setImageUri: (uri: string | null) => void;
  setResult: (result: AnalyzeResponse | null) => void;
  reset: () => void;
}

export const useAnalysisSessionStore = create<AnalysisSessionState>((set) => ({
  imageUri: null,
  result: null,
  setImageUri: (uri) => set({ imageUri: uri }),
  setResult: (result) => set({ result }),
  reset: () => set({ imageUri: null, result: null }),
}));
