
"use client";

import { PuzzleDisplay } from "@/components/neuronet/PuzzleDisplay";
import { puzzles } from "@/lib/puzzles";
import { notFound, useRouter, useParams } from 'next/navigation';
import { useGameStore } from "@/store/game-store";
import { useEffect, useState } from "react";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function PuzzlePage() {
  const router = useRouter();
  const params = useParams();
  const puzzleId = Array.isArray(params.puzzleId) ? params.puzzleId[0] : params.puzzleId;
  
  const { levels } = useGameStore();
  const [puzzle, setPuzzle] = useState<(typeof puzzles)[0] | null>(null);
  const [levelStatus, setLevelStatus] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait until both puzzleId and the game state (levels) are available
    if (puzzleId && levels.length > 0) {
      const foundPuzzle = puzzles.find((p) => p.id === puzzleId);
      
      if (!foundPuzzle) {
        // If puzzle ID is invalid, redirect to not found
        return notFound();
      }
      
      const levelInfo = levels.find(l => l.id === puzzleId);
      
      if (!levelInfo) {
        // This can happen if game state is somehow out of sync.
        // Let's treat it as loading until state is consistent.
        return; 
      }

      setPuzzle(foundPuzzle);
      setLevelStatus(levelInfo.status);

      // If the level is locked, redirect the user away.
      if (levelInfo.status === 'locked') {
        router.replace('/levels');
      } else {
        // Otherwise, we are good to show the puzzle.
        setIsLoading(false);
      }
    }
  }, [puzzleId, levels, router]);

  if (isLoading) {
    return (
       <div className="flex flex-col min-h-screen">
        <GameHeader />
        <main className="flex-grow flex items-center justify-center p-4">
            <div className="flex items-center space-x-2 text-accent">
                <Loader2 className="h-6 w-6 animate-spin" />
                <p>Accessing memory node...</p>
            </div>
        </main>
      </div>
    );
  }
  
  if (!puzzle) {
    // This state should ideally not be reached if logic above is correct,
    // but acts as a fallback to prevent crashing.
    return notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8 relative">
        <Button variant="ghost" onClick={() => router.push('/levels')} className="absolute top-4 left-4 md:top-8 md:left-8">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Memory Map
        </Button>
        <PuzzleDisplay puzzle={puzzle} />
      </main>
    </div>
  );
}
