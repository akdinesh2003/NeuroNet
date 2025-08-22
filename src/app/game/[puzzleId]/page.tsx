
"use client";

import { PuzzleDisplay } from "@/components/neuronet/PuzzleDisplay";
import { puzzles } from "@/lib/puzzles";
import { notFound, useRouter, useParams } from 'next/navigation';
import { useGameStore } from "@/store/game-store";
import { useEffect } from "react";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useHasMounted } from "@/hooks/use-has-mounted";

export default function PuzzlePage() {
  const router = useRouter();
  const params = useParams();
  const puzzleId = Array.isArray(params.puzzleId) ? params.puzzleId[0] : params.puzzleId;
  
  const hasMounted = useHasMounted();
  const { levels } = useGameStore();
  
  const puzzle = puzzles.find((p) => p.id === puzzleId);
  const levelState = levels.find((l) => l.id === puzzleId);

  useEffect(() => {
    // If the page has mounted but the level is still locked, redirect.
    // This runs AFTER the client-side state is guaranteed to be loaded.
    if (hasMounted && (!levelState || levelState.status === 'locked')) {
      router.replace('/levels');
    }
  }, [hasMounted, levelState, router]);

  if (!puzzle) {
    // If puzzle ID is invalid from the start
    notFound();
  }

  // Show a loading state until the component has mounted and we have valid state.
  // This is the key change: we wait for hydration AND a valid level state before proceeding.
  if (!hasMounted || !levelState || levelState.status === 'locked') {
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
  
  // If we've mounted and the user is allowed, show the puzzle.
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
