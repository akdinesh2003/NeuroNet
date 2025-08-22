"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useGameStore } from "@/store/game-store";
import { Play, Repeat, Swords, BookOpen } from "lucide-react";
import Link from "next/link";
import { GameHeader } from "@/components/game/GameHeader";

export default function GameHub() {
  const { startNewGame } = useGameStore();

  const handleNewGame = () => {
    if (confirm("Are you sure you want to start a new game? Your current progress will be lost.")) {
      startNewGame();
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline">Game Hub</CardTitle>
            <CardDescription>Your journey begins here. Choose your path.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" size="lg" asChild>
              <Link href="/levels">
                <Play className="mr-2 h-5 w-5" /> Continue Quest
              </Link>
            </Button>
            <Button className="w-full" size="lg" variant="secondary" asChild>
              <Link href="/levels">
                <Swords className="mr-2 h-5 w-5" /> Select Level
              </Link>
            </Button>
            <Button className="w-full" size="lg" variant="secondary" asChild>
              <Link href="/lore">
                <BookOpen className="mr-2 h-5 w-5" /> Game Lore
              </Link>
            </Button>
            <Button className="w-full" size="lg" variant="outline" onClick={handleNewGame}>
              <Repeat className="mr-2 h-5 w-5" /> Start New Game
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
