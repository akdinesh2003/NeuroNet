import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { KeyRound, BrainCircuit, Puzzle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 bg-gradient-to-b from-background to-slate-950">
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground via-slate-300 to-accent-foreground">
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
