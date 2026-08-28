import React from 'react';
import { ScrollView, TouchableOpacity, Text, View } from 'react-native';
import { FACE_SHAPES, FaceShape, faceShapeMap } from '@/constants/faceShapes';
import { useHistoryStore } from '@/stores/historyStore';
import { Search, Filter } from 'lucide-react-native';
import { colors } from '@/constants/theme';

export function HistoryFilterBar() {
  const { filterShape, setFilterShape } = useHistoryStore();

  const options: Array<FaceShape | 'All'> = ['All', ...FACE_SHAPES];

  return (
    <View className="py-sm">
      {/* Fake Search Bar & Filter Icon */}
      <View className="flex-row items-center px-xl mb-md">
        <View className="flex-1 flex-row items-center bg-accent-soft dark:bg-white/10 rounded-full h-12 px-md mr-md">
          <Search size={20} color={colors['text-primary']} className="mr-sm" />
          <Text className="font-manrope text-body text-text-secondary dark:text-surface/70">
            Search history
          </Text>
        </View>
        <TouchableOpacity className="w-12 h-12 rounded-full border border-surface-muted dark:border-white/20 items-center justify-center">
          <Filter size={20} color={colors['text-primary']} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}
      >
        {options.map((shape) => {
          const isActive = filterShape === shape;
          const badgeColor = shape === 'All' ? '#7B8EB5' : faceShapeMap[shape].color;
          
          return (
            <TouchableOpacity
              key={shape}
              onPress={() => setFilterShape(shape)}
              className={`px-md py-xs rounded-full border border-border dark:border-dark-border ${
                isActive ? 'bg-surface dark:bg-dark-surface' : 'bg-transparent'
              }`}
            >
              <View className="flex-row items-center gap-2">
                <View 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: badgeColor }}
                />
                <Text 
                  className={`font-manrope-semibold text-sm ${
                    isActive 
                      ? 'text-text-primary dark:text-surface' 
                      : 'text-text-secondary dark:text-surface/70'
                  }`}
                >
                  {shape}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
