"use client";

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { puzzles } from '@/lib/puzzles';

export type LevelStatus = 'locked' | 'unlocked' | 'completed';

type LevelState = {
  id: string;
  status: LevelStatus;
};

type GameState = {
  levels: LevelState[];
  isLoaded: boolean;
};

type GameActions = {
  unlockLevel: (id: string) => void;
  completeLevel: (id: string) => void;
  startNewGame: () => void;
  loadInitialState: () => void;
};

const getInitialLevels = (): LevelState[] => {
  const initialLevels = puzzles.map((puzzle, index) => ({
    id: puzzle.id,
    status: index === 0 ? ('unlocked' as const) : ('locked' as const),
  }));
  return initialLevels;
};


export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      levels: [],
      isLoaded: false,
      loadInitialState: () => {
        if (!get().isLoaded) {
          set({ levels: getInitialLevels(), isLoaded: true });
        }
      },
      startNewGame: () => set({ levels: getInitialLevels() }),
      unlockLevel: (id) =>
        set((state) => {
          const newLevels = state.levels.map((level) =>
            level.id === id && level.status === 'locked' ? { ...level, status: 'unlocked' } : level
          );
          return { levels: newLevels };
        }),
      completeLevel: (id) =>
        set((state) => {
          const currentLevelIndex = state.levels.findIndex((level) => level.id === id);
          const newLevels = [...state.levels];
          
          if (currentLevelIndex !== -1) {
            newLevels[currentLevelIndex].status = 'completed';
            // Unlock the next level if it exists
            const nextLevelIndex = currentLevelIndex + 1;
            if (nextLevelIndex < newLevels.length) {
                if (newLevels[nextLevelIndex].status === 'locked') {
                    newLevels[nextLevelIndex].status = 'unlocked';
                }
            }
          }
          return { levels: newLevels };
        }),
    }),
    {
      name: 'crypticcanvas-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
          if (state) {
            state.isLoaded = true;
          }
      }
    }
  )
);
