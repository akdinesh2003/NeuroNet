
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Map } from "lucide-react";

export function GameHeader() {
  return (
    <header className="w-full p-4 border-b border-primary/20 bg-background/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold font-headline glitch text-primary hover:text-accent transition-colors" data-text="NeuroNet">
          NeuroNet
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/game">
              <Home className="mr-2 h-4 w-4" />
              Mainframe
            </Link>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/levels">
              <Map className="mr-2 h-4 w-4" />
              Memory Map
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
