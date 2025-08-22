
"use client";

import { PuzzleDisplay } from "@/components/neuronet/PuzzleDisplay";
import { puzzles } from "@/lib/puzzles";
import { notFound, useRouter, useParams } from 'next/navigation';
import { useGameStore } from "@/store/game-store";
import { useEffect } from "react";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PuzzlePage() {
  const router = useRouter();
  const params = useParams();
  const puzzleId = Array.isArray(params.puzzleId) ? params.puzzleId[0] : params.puzzleId;
  
  const { levels } = useGameStore();
  const puzzle = puzzles.find((p) => p.id === puzzleId);
  const levelStatus = levels.find(l => l.id === puzzleId)?.status;

  useEffect(() => {
    if (levelStatus === 'locked') {
      router.replace('/levels');
    }
  }, [levelStatus, router]);

  if (!puzzle) {
    notFound();
  }

  if (levelStatus === 'locked') {
    return (
       <div className="flex flex-col min-h-screen">
        <GameHeader />
        <main className="flex-grow flex items-center justify-center p-4">
            <p>Accessing memory node... Redirecting...</p>
        </main>
      </div>
    );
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
