import { useMutation } from '@tanstack/react-query';
import { analyzeImage } from '@/services/api/analyze';
import { AnalyzeResponse } from '@/services/api/types';

export function useAnalyze() {
  return useMutation<AnalyzeResponse, Error, string>({
    mutationFn: (imageUri: string) => analyzeImage(imageUri),
  });
}
