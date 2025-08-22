"use client";

import { useEffect } from "react";
import { GameHeader } from "@/components/game/GameHeader";
import { LevelCard } from "@/components/game/LevelCard";
import { puzzles } from "@/lib/puzzles";
import { useGameStore } from "@/store/game-store";
import { useHasMounted } from "@/hooks/use-has-mounted";

export default function LevelsPage() {
  const hasMounted = useHasMounted();
  const { levels, startNewGame } = useGameStore();

  useEffect(() => {
    // This effect ensures that if the stored state is empty for some reason,
    // we re-initialize it. This can happen on the very first load.
    if (hasMounted && levels.length === 0) {
        startNewGame();
    }
  }, [hasMounted, levels, startNewGame]);
  
  if (!hasMounted) {
    return (
      <div className="flex flex-col min-h-screen">
        <GameHeader />
        <main className="flex-grow container mx-auto p-4 md:p-8">
            <h1 className="text-4xl font-bold font-headline mb-8">Loading Levels...</h1>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-bold font-headline mb-8">Select a Challenge</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {puzzles.map((puzzle) => {
            const levelState = levels.find((l) => l.id === puzzle.id);
            return (
              <LevelCard
                key={puzzle.id}
                puzzle={puzzle}
                status={levelState?.status || 'locked'}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
}
