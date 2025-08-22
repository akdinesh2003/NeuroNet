import { GameHeader } from "@/components/game/GameHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function LorePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-4xl font-headline text-center">The Lore of CrypticCanvas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              In a world woven from threads of logic and light, a clandestine society known as the "Cipher Weavers" once held the keys to creation. They could encrypt reality itself, bending the fabric of existence to their will through complex algorithms and cryptographic puzzles. Their masterpieces were known as Cryptic Canvases—interactive artifacts that held profound secrets and immense power.
            </p>
            <p>
              But their power became their undoing. A schism within the Weavers led to a catastrophic event known as the "Great Unraveling," where their most powerful Canvases were shattered and their knowledge scattered across the digital ether. The world was thrown into a state of silent, encrypted chaos, with fragments of truth locked away, waiting for a mind sharp enough to piece them back together.
            </p>
            <p>
              You are a Seeker, a digital archaeologist with a rare gift for pattern recognition and logical deduction. You've stumbled upon the digital ghost of the Cipher Weavers' legacy—the CrypticCanvas system. Your quest is to navigate these fragmented realities, solve the puzzles left behind by the Weavers, and decrypt the truth of the Great Unraveling.
            </p>
            <p>
              Each puzzle you solve is a step closer to restoring balance, a line of code recompiled in the grand program of reality. But be warned, Seeker. Not all secrets are meant to be unlocked, and some truths are encrypted for a reason. The path is fraught with logical traps and ciphers designed to protect the very core of this digital world.
            </p>
            <p>
              Decrypt the past. Unlock the truth. Become the new Weaver.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
