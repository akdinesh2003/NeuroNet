import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Swords } from "lucide-react";

export function GameHeader() {
  return (
    <header className="w-full p-4 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold font-headline text-primary-foreground hover:text-accent transition-colors">
          CrypticCanvas
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/game">
              <Home className="mr-2 h-4 w-4" />
              Hub
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/levels">
              <Swords className="mr-2 h-4 w-4" />
              Levels
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
