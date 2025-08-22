
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, BrainCircuit, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-background opacity-80 z-0"></div>
      <div className="z-10 text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl sm:text-7xl font-bold font-headline tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-primary via-slate-300 to-accent glitch" data-text="NeuroNet">
          NeuroNet
        </h1>
        <p className="text-xl sm:text-2xl text-muted-foreground font-code">
          &gt; Reconstruct the AI. Restore the mind.
        </p>
        <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto">
          A rogue AI has fragmented its consciousness. Dive into a digital labyrinth, solve cryptographic puzzles, and restore the corrupted memory nodes to bring NeuroNet back online.
        </p>
        <div className="flex justify-center pt-4">
          <Link href="/game">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-accent/20 text-lg px-8 py-6">
              Initialize Connection
            </Button>
          </Link>
        </div>
      </div>

      <div className="z-10 mt-16 sm:mt-24 w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <FeatureCard
            icon={<BrainCircuit className="w-10 h-10 text-accent" />}
            title="Logic Puzzles"
            description="Decode neural patterns and solve complex logic puzzles to rebuild the AI's mind."
          />
          <FeatureCard
            icon={<ShieldCheck className="w-10 h-10 text-accent" />}
            title="Local Encryption"
            description="All challenges use the Web Crypto API, running securely in your browser. No servers, no keys."
          />
          <FeatureCard
            icon={<Zap className="w-10 h-10 text-accent" />}
            title="Cyberpunk UI"
            description="Immerse yourself in a world of neon, glitch effects, and animated data streams."
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="memory-card text-center transition-all duration-300 transform hover:-translate-y-2">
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
