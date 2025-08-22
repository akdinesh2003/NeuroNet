
"use client";

import { PuzzleDisplay } from "@/components/neuronet/PuzzleDisplay";
import { puzzles } from "@/lib/puzzles";
import { notFound, useRouter, useParams } from 'next/navigation';
import { useGameStore } from "@/store/game-store";
import { useEffect, useState } from "react";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useChallengeGuard } from "@/hooks/use-challenge-guard";

export default function PuzzlePage() {
  const router = useRouter();
  const params = useParams();
  const puzzleId = Array.isArray(params.puzzleId) ? params.puzzleId[0] : params.puzzleId;
  
  const { isLoading, isAllowed } = useChallengeGuard(puzzleId);

  const puzzle = puzzles.find((p) => p.id === puzzleId);

  useEffect(() => {
    // Once loading is complete, if the user is not allowed, redirect them.
    if (!isLoading && !isAllowed) {
      router.replace('/levels');
    }
  }, [isLoading, isAllowed, router]);
  
  // If we're loading or the puzzle ID is invalid, show a loading screen.
  // The guard will handle redirection if access is denied.
  if (isLoading || !puzzle) {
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
  
  // If the user is allowed, show the puzzle.
  if (isAllowed) {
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

  // Fallback, should be covered by the loading state.
  return null;
}
