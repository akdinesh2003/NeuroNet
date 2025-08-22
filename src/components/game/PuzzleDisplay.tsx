"use client";

import { useState, useMemo, useEffect } from 'react';
import type { Puzzle } from '@/lib/puzzles';
import { useGameStore } from '@/store/game-store';
import { decryptAES } from '@/lib/crypto';
import { getAdaptiveHint } from '@/ai/flows/adaptive-hint-tool';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle, Lightbulb, Loader2, XCircle, Timer } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function PuzzleDisplay({ puzzle }: { puzzle: Puzzle }) {
  const [userInput, setUserInput] = useState('');
  const [attempts, setAttempts] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hint, setHint] = useState<string>('');
  const [isHintLoading, setIsHintLoading] = useState(false);
  const [time, setTime] = useState(0);
  const { completeLevel } = useGameStore();
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => prevTime + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  const decryptedContent = useMemo(() => {
    if (puzzle.puzzleType === 'caesar_cipher') {
      const shift = 3; // From puzzle prompt
      return userInput.toLowerCase() === puzzle.solution.toLowerCase() ? puzzle.solution : '...';
    }
    return '...';
  }, [puzzle, userInput]);

  const handleSolve = async () => {
    setIsLoading(true);
    setAttempts(prev => [...prev, userInput]);
    let success = false;

    if (puzzle.puzzleType === 'caesar_cipher') {
      success = userInput.toLowerCase().trim() === puzzle.solution.toLowerCase().trim();
    } else if (puzzle.puzzleType === 'aes_decrypt') {
      const decrypted = await decryptAES(puzzle.encryptedContent, userInput.trim());
      success = !!decrypted;
    }

    setIsCorrect(success);
    setIsLoading(false);

    if (success) {
      completeLevel(puzzle.id);
      toast({
        title: "Success!",
        description: "You've uncovered a piece of the mystery.",
        variant: 'default',
      });
      setTimeout(() => router.push('/levels'), 2000);
    }
  };
  
  const getHint = async () => {
    setIsHintLoading(true);
    setHint('');
    try {
      const result = await getAdaptiveHint({
        puzzleName: puzzle.name,
        playerProgress: `The player has tried the following solutions: ${attempts.join(', ')}. Their last attempt was '${userInput}'.`,
        puzzleState: `The player is presented with the puzzle prompt: "${puzzle.prompt}". The encrypted content is visible.`
      });
      setHint(result.hint);
    } catch (error) {
      console.error("Error getting hint:", error);
      setHint("Sorry, I'm unable to provide a hint right now.");
    } finally {
      setIsHintLoading(false);
    }
  };


  return (
    <div className="container mx-auto p-4 md:p-8 flex items-center justify-center">
      <Card className="w-full max-w-2xl bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-3xl font-headline">{puzzle.name}</CardTitle>
            <div className="flex items-center text-lg font-mono bg-primary/10 text-primary-foreground p-2 rounded-md">
                <Timer className="mr-2" /> {formatTime(time)}
            </div>
          </div>
          <CardDescription>{puzzle.description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-md bg-muted/50 border border-border">
            <p className="font-bold text-lg text-accent font-headline">Prompt</p>
            <p className="italic text-muted-foreground">{puzzle.prompt}</p>
          </div>
          <div className="p-4 rounded-md bg-background">
            <p className="font-mono text-sm break-all text-green-400">
              {puzzle.puzzleType === 'aes_decrypt' ? `ENCRYPTED DATA: ${puzzle.encryptedContent}`: `ENCRYPTED MESSAGE: ${puzzle.encryptedContent}`}
            </p>
          </div>

          {isCorrect === null && (
            <div className="space-y-4">
              <Input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Enter your solution..."
                aria-label="Puzzle solution input"
                className="text-lg"
              />
              <div className="flex gap-4">
                <Button onClick={handleSolve} disabled={isLoading || !userInput} className="flex-grow">
                  {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" onClick={getHint} disabled={isHintLoading}>
                      <Lightbulb className="mr-2 h-4 w-4" />
                      Hint
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Adaptive Hint</DialogTitle>
                      <DialogDescription>
                        Based on your progress, here's a little nudge.
                      </DialogDescription>
                    </DialogHeader>
                    {isHintLoading && <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-accent"/></div>}
                    {hint && <p className="py-4">{hint}</p>}
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          )}

          {isCorrect === false && (
            <Alert variant="destructive">
              <XCircle className="h-4 w-4" />
              <AlertTitle>Incorrect</AlertTitle>
              <AlertDescription>
                That's not quite right. Try another approach.
                <Button variant="link" onClick={() => setIsCorrect(null)} className="p-1 h-auto">Try Again</Button>
              </AlertDescription>
            </Alert>
          )}

          {isCorrect === true && (
            <Alert className="border-green-500 text-green-400">
              <CheckCircle className="h-4 w-4 text-green-500" />
              <AlertTitle>Decryption Successful!</AlertTitle>
              <AlertDescription>
                {puzzle.successMessage}
                <div className="mt-4 p-4 bg-background rounded-md font-mono text-green-300">
                  {puzzle.solution}
                </div>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
