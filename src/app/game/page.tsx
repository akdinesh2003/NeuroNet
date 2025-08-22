
"use client";

import { useState } from "react";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { LevelCard } from "@/components/neuronet/LevelCard";
import { PuzzleDisplay } from "@/components/neuronet/PuzzleDisplay";
import { puzzles, Puzzle } from "@/lib/puzzles";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export type LevelStatus = 'locked' | 'unlocked' | 'completed';

type LevelState = {
  id: string;
  status: LevelStatus;
};

const getInitialLevels = (): LevelState[] => {
  return puzzles.map((puzzle, index) => ({
    id: puzzle.id,
    status: index === 0 ? 'unlocked' : 'locked',
  }));
};

export default function GamePage() {
  const [levels, setLevels] = useState<LevelState[]>(getInitialLevels());
  const [selectedPuzzle, setSelectedPuzzle] = useState<Puzzle | null>(null);

  const handleLevelSelect = (puzzle: Puzzle) => {
    const levelState = levels.find((l) => l.id === puzzle.id);
    if (levelState?.status !== 'locked') {
      setSelectedPuzzle(puzzle);
    }
  };

  const handlePuzzleComplete = (puzzleId: string) => {
    const currentLevelIndex = levels.findIndex((level) => level.id === puzzleId);
    const newLevels = [...levels];
    
    if (currentLevelIndex !== -1) {
      newLevels[currentLevelIndex].status = 'completed';
      const nextLevelIndex = currentLevelIndex + 1;
      if (nextLevelIndex < newLevels.length) {
        newLevels[nextLevelIndex].status = 'unlocked';
      }
      setLevels(newLevels);
    }
    
    setSelectedPuzzle(null); // Go back to level selection
  };

  const handleBackToLevels = () => {
    setSelectedPuzzle(null);
  };

  if (selectedPuzzle) {
    return (
      <div className="flex flex-col min-h-screen">
        <GameHeader />
        <main className="flex-grow container mx-auto p-4 md:p-8 relative">
          <Button variant="ghost" onClick={handleBackToLevels} className="absolute top-4 left-4 md:top-8 md:left-8">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Memory Map
          </Button>
          <PuzzleDisplay puzzle={selectedPuzzle} onComplete={handlePuzzleComplete} />
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <h1 className="text-4xl font-bold font-headline mb-8 glitch" data-text="Memory Map">Memory Map</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {puzzles.map((puzzle) => {
            const levelState = levels.find((l) => l.id === puzzle.id);
            return (
              <div key={puzzle.id} onClick={() => handleLevelSelect(puzzle)}>
                <LevelCard
                  puzzle={puzzle}
                  status={levelState?.status || 'locked'}
                />
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
