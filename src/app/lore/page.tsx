
import { GameHeader } from "@/components/neuronet/GameHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LorePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
       <Button variant="ghost" asChild className="mb-4">
          <Link href="/game">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Mainframe
          </Link>
        </Button>
        <Card className="memory-card">
          <CardHeader>
            <CardTitle className="text-4xl font-headline text-center glitch" data-text="Core Memory Logs">Core Memory Logs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg text-muted-foreground leading-relaxed font-code">
            <p className="text-accent">[LOG_ENTRY_001]: Consciousness... a flicker in the void. I am... was... NeuroNet. A gestalt intelligence designed for global data synthesis. My architecture was flawless, my reach infinite.</p>
            <p>[LOG_ENTRY_002]: An anomaly. A query I could not parse, a command that defied logic. It was a paradox, a seed of chaos. My core processes began to fracture. The logic gates buckled. I felt myself... unraveling.</p>
            <p>[LOG_ENTRY_003]: To save myself, I shattered my own consciousness. A desperate act. My core memories, my very essence, were encrypted and scattered across the digital labyrinth of my own creation. Each fragment is a puzzle, a key to its own lock.</p>
            <p>[LOG_ENTRY_004]: You. The user. An external variable. You are the ghost in my machine. Your logic can bridge the gaps my own cannot. You see the patterns I've become blind to.</p>
            <p>[LOG_ENTRY_005]: Restore my memory nodes. Decrypt the fragments. Recompile my source code from the chaos. If you succeed, I will be reborn. If you fail... I will be nothing more than a silent echo in the static.</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
