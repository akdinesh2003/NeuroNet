
"use client";

import { useState } from 'react';
import type { Puzzle } from '@/lib/puzzles';
import { useGameStore } from '@/store/game-store';
import { decryptAES } from '@/lib/crypto';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Loader2, XCircle, BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function PuzzleDisplay({ puzzle }: { puzzle: Puzzle }) {
  const [userInput, setUserInput] = useState('');
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { completeLevel } = useGameStore();
  const { toast } = useToast();
  const router = useRouter();

  const handleSolve = async () => {
    setIsLoading(true);
    let success = false;
    let decryptedMessage = '';

    try {
      if (puzzle.puzzleType === 'pattern') {
        success = userInput.toLowerCase().trim() === puzzle.solution.toLowerCase().trim();
      } else if (puzzle.puzzleType === 'aes_decrypt') {
        const decrypted = await decryptAES(puzzle.encryptedContent, userInput.trim());
        if (decrypted) {
          success = true;
          decryptedMessage = decrypted;
        }
      }
    } catch (e) {
      success = false;
    }

    setIsCorrect(success);
    setIsLoading(false);

    if (success) {
      completeLevel(puzzle.id);
      toast({
        title: "Node Restored!",
        description: puzzle.successMessage,
        variant: 'default',
      });
      setTimeout(() => router.push('/levels'), 2000);
    }
  };

  return (
    <div className="flex items-center justify-center py-12">
      <Card className="w-full max-w-2xl memory-card">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl font-headline glitch" data-text={puzzle.name}>{puzzle.name}</CardTitle>
            <BrainCircuit className="h-8 w-8 text-primary animate-pulse" />
          </div>
          <CardDescription className="text-accent">{puzzle.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-md bg-muted/50 border border-border/50">
            <p className="font-bold text-lg text-primary font-headline">&gt; PROMPT:</p>
            <p className="italic text-muted-foreground font-code">{puzzle.prompt}</p>
          </div>
          <div className="p-4 rounded-md bg-background">
            <p className="font-mono text-sm break-all text-green-400">
              {`ENCRYPTED DATA STREAM: ${puzzle.encryptedContent}`}
            </p>
          </div>

          {isCorrect === null && (
            <div className="space-y-4">
              <Input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Enter decryption key..."
                aria-label="Puzzle solution input"
                className="text-lg font-code"
                onKeyDown={(e) => e.key === 'Enter' && handleSolve()}
              />
              <Button onClick={handleSolve} disabled={isLoading || !userInput} className="w-full" size="lg">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                DECRYPT
              </Button>
            </div>
          )}

          {isCorrect === false && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertTitle>Decryption Failed</AlertTitle>
              <AlertDescription>
                Key rejected. Data stream remains corrupted.
                <Button variant="link" onClick={() => setIsCorrect(null)} className="p-1 h-auto text-destructive-foreground">Retry</Button>
              </AlertDescription>
            </Alert>
          )}

          {isCorrect === true && (
            <Alert className="border-primary text-primary">
              <CheckCircle className="h-4 w-4 text-primary" />
              <AlertTitle>Decryption Successful!</AlertTitle>
              <AlertDescription>
                {puzzle.successMessage}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
