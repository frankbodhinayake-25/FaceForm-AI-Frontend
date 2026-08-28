import { useQuery } from '@tanstack/react-query';
import { checkHealth } from '@/services/api/health';

export function useHealthCheck() {
  return useQuery({
    queryKey: ['health'],
    queryFn: checkHealth,
    retry: 2,
    refetchOnWindowFocus: true,
  });
}
