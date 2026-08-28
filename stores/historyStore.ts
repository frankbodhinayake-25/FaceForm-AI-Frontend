import { create } from 'zustand';
import { FaceShape } from '@/constants/faceShapes';

export type SortOrder = 'date_desc' | 'date_asc' | 'confidence_desc';

interface HistoryState {
  filterShape: FaceShape | 'All';
  sortOrder: SortOrder;
  setFilterShape: (shape: FaceShape | 'All') => void;
  setSortOrder: (order: SortOrder) => void;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  filterShape: 'All',
  sortOrder: 'date_desc',
  setFilterShape: (shape) => set({ filterShape: shape }),
  setSortOrder: (order) => set({ sortOrder: order }),
}));
