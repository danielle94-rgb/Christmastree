import { create } from 'zustand';
import { TreeMode } from './types';

interface AppState {
  mode: TreeMode;
  setMode: (mode: TreeMode) => void;
  toggleMode: () => void;
}

export const useStore = create<AppState>((set) => ({
  mode: TreeMode.SCATTERED,
  setMode: (mode) => set({ mode }),
  toggleMode: () => set((state) => ({
    mode: state.mode === TreeMode.SCATTERED ? TreeMode.TREE_SHAPE : TreeMode.SCATTERED
  })),
}));
