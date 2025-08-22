import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { KeyRound, BrainCircuit, Puzzle, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 relative">
       <Dialog>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" className="absolute top-4 right-4">
            <HelpCircle className="h-6 w-6" />
            <span className="sr-only">How to Play</span>
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-2xl font-headline">How to Play CrypticCanvas</DialogTitle>
            <DialogDescription>Your guide to decrypting the past.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 text-muted-foreground">
            <p><strong>1. Start Your Quest:</strong> Begin your journey from the main screen and navigate to the Game Hub.</p>
            <p><strong>2. Select a Level:</strong> Choose an unlocked puzzle from the levels screen. You must complete puzzles in order to unlock new ones.</p>
            <p><strong>3. Read the Prompt:</strong> Each puzzle presents you with a prompt and an encrypted message. Read the prompt carefully for clues.</p>
            <p><strong>4. Solve the Puzzle:</strong> Use your logic and wits to figure out the solution. This could be a password, a decrypted phrase, or a key.</p>
            <p><strong>5. Get a Hint:</strong> If you're stuck, use the "Hint" button. An AI-powered guide will give you a nudge in the right direction without spoiling the answer.</p>
            <p><strong>6. Unlock the Truth:</strong> Successfully solving a puzzle will reveal a piece of the story and unlock the next challenge. Good luck, Seeker!</p>
          </div>
        </DialogContent>
      </Dialog>
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground via-slate-300 to-accent">
          CrypticCanvas
        </h1>
        <p className="text-xl sm:text-2xl text-muted-foreground italic">
          “Decrypt the past. Unlock the truth.”
        </p>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
          Welcome, seeker of secrets. CrypticCanvas is a browser-based puzzle adventure where your logic and wits are your greatest assets. Solve cryptographic riddles, uncover encrypted messages, and progress through a story shrouded in mystery.
        </p>
        <div className="flex justify-center pt-4">
          <Link href="/game">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-accent/20">
              Start Your Quest
            </Button>
          </Link>
        </div>
      </div>

      <div className="mt-16 sm:mt-24 w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <FeatureCard
            icon={<KeyRound className="w-10 h-10 text-accent" />}
            title="Encrypted Clues"
            description="Each puzzle unlocks a message encrypted with modern algorithms. Use your intellect to decrypt the truth."
          />
          <FeatureCard
            icon={<BrainCircuit className="w-10 h-10 text-accent" />}
            title="Logic Puzzles"
            description="Challenge your mind with logic puzzles, cipher challenges, and pattern recognition tasks."
          />
          <FeatureCard
            icon={<Puzzle className="w-10 h-10 text-accent" />}
            title="Immersive Story"
            description="Your choices and puzzle-solving skills shape a branching narrative filled with twists and secrets."
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50 text-center hover:border-accent/50 hover:bg-card/70 transition-all duration-300 transform hover:-translate-y-2">
      <CardHeader className="items-center">
        {icon}
        <CardTitle className="mt-4 font-headline text-2xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
