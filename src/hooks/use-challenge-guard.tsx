
"use client";

import { useState, useEffect } from 'react';
import { useGameStore } from '@/store/game-store';

/**
 * A hook to protect challenge pages from being accessed if they are locked.
 * It handles the initial loading state from the Zustand store.
 * @param challengeId The ID of the challenge/puzzle to check.
 * @returns An object with `isLoading` and `isAllowed` states.
 */
export function useChallengeGuard(challengeId: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [isAllowed, setIsAllowed] = useState(false);

  // Zustand's persist middleware rehydrates the store asynchronously.
  // We need to know when this rehydration is complete to get the correct state.
  const isRehydrated = useGameStore.persist.hasHydrated();
  const { levels } = useGameStore();

  useEffect(() => {
    // Only perform the check once rehydration is complete.
    if (!isRehydrated) {
      return;
    }

    const levelInfo = levels.find(l => l.id === challengeId);

    // A level is accessible if it exists and its status is not 'locked'.
    if (levelInfo && levelInfo.status !== 'locked') {
      setIsAllowed(true);
    } else {
      setIsAllowed(false);
    }

    setIsLoading(false);
  }, [challengeId, levels, isRehydrated]);

  return { isLoading, isAllowed };
}
