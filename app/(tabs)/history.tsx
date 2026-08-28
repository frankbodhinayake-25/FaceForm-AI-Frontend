import React from 'react';
import { View, FlatList, ActivityIndicator, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useAnalyses, useDeleteAnalysis } from '@/hooks/useHistory';
import { useHistoryStore } from '@/stores/historyStore';
import { HistoryFilterBar } from '@/components/history/HistoryFilterBar';
import { HistoryListItem } from '@/components/history/HistoryListItem';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { History, WifiOff } from 'lucide-react-native';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';
import { useQueryClient } from '@tanstack/react-query';
import { HISTORY_QUERY_KEY } from '@/hooks/useHistory';

export default function HistoryScreen() {
  const { data: analyses, isLoading, isError, error, refetch } = useAnalyses();
  const { mutate: deleteAnalysis } = useDeleteAnalysis();
  const { filterShape } = useHistoryStore();

  const filteredAnalyses = React.useMemo(() => {
    if (!analyses) return [];
    if (filterShape === 'All') return analyses;
    return analyses.filter(a => a.face_shape === filterShape);
  }, [analyses, filterShape]);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top']}>
        <View className="bg-background dark:bg-dark-background pb-sm">
          <HistoryFilterBar />
        </View>
        <View className="p-xl gap-md mt-md">
          {[1, 2, 3, 4, 5].map((i) => (
            <View key={i} className="flex-row items-center gap-md">
              <Skeleton width={64} height={64} borderRadius={16} />
              <View className="flex-1 gap-2">
                <Skeleton width="60%" height={24} />
                <Skeleton width="40%" height={16} />
              </View>
              <View className="items-end gap-2">
                <Skeleton width={40} height={24} />
                <Skeleton width={50} height={16} />
              </View>
            </View>
          ))}
        </View>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top']}>
        <View className="items-center py-md">
          <Text className="font-manrope-bold text-h3 text-text-primary dark:text-surface">
            History
          </Text>
        </View>
        <EmptyState
          icon={<WifiOff size={48} color="#7B8EB5" />}
          title="Could not load history"
          subtitle={error?.message || 'Something went wrong. Check your connection and try again.'}
          actionTitle="Retry"
          onAction={() => refetch()}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background dark:bg-dark-background" edges={['top']}>
      <View className="bg-background dark:bg-dark-background pb-sm">
        <View className="items-center py-md">
          <Text className="font-manrope-bold text-h3 text-text-primary dark:text-surface">
            History
          </Text>
        </View>
        <HistoryFilterBar />
      </View>

      <FlatList
        data={filteredAnalyses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filteredAnalyses.length === 0 ? { flex: 1 } : { paddingBottom: 100 }}
        ListEmptyComponent={
          <EmptyState
            icon={<History size={48} color="#7B8EB5" />}
            title={filterShape === 'All' ? 'No analyses yet' : `No ${filterShape} faces`}
            subtitle={filterShape === 'All' ? 'Your saved face analyses will appear here.' : 'Try scanning a new face.'}
            actionTitle={filterShape === 'All' ? 'Analyze Face' : undefined}
            onAction={filterShape === 'All' ? () => router.push('/analysis/capture') : undefined}
          />
        }
        renderItem={({ item }) => (
          <HistoryListItem 
            analysis={item} 
            onPress={() => router.push(`/history/${item.id}`)}
            onDelete={() => deleteAnalysis(item.id)}
          />
        )}
        ListFooterComponent={filteredAnalyses.length > 0 ? <PrototypeBanner /> : null}
      />
    </SafeAreaView>
  );
}
