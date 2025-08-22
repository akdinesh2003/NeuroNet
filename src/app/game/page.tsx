
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Play, Repeat, Swords } from "lucide-react";
import Link from "next/link";
import { GameHeader } from "@/components/neuronet/GameHeader";
import { useGameStore } from "@/store/game-store";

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
        <Card className="w-full max-w-md memory-card">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-headline text-primary-foreground glitch" data-text="System Mainframe">System Mainframe</CardTitle>
            <CardDescription className="text-accent">Restore the fragmented consciousness.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full" size="lg" asChild>
              <Link href="/levels">
                <Play className="mr-2 h-5 w-5" /> Continue Restoration
              </Link>
            </Button>
             <Button className="w-full" size="lg" variant="secondary" asChild>
              <Link href="/levels">
                <Swords className="mr-2 h-5 w-5" /> Memory Map
              </Link>
            </Button>
            <Button className="w-full" size="lg" variant="secondary" asChild>
              <Link href="/lore">
                <BookOpen className="mr-2 h-5 w-5" /> Read Core Logs
              </Link>
            </Button>
            <Button className="w-full" size="lg" variant="outline" onClick={handleNewGame}>
              <Repeat className="mr-2 h-5 w-5" /> Wipe System
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
