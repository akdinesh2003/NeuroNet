
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, Unlock, CheckCircle, BrainCircuit } from "lucide-react";
import type { Puzzle } from "@/lib/puzzles";
import type { LevelStatus } from "@/store/game-store";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface LevelCardProps {
  puzzle: Puzzle;
  status: LevelStatus;
}

const statusMap = {
  locked: {
    icon: <Lock className="h-6 w-6 text-destructive" />,
    badge: <Badge variant="destructive">LOCKED</Badge>,
    classes: "border-destructive/20 bg-destructive/10 cursor-not-allowed opacity-50",
    titleClass: "text-muted-foreground"
  },
  unlocked: {
    icon: <BrainCircuit className="h-6 w-6 text-accent animate-pulse" />,
    badge: <Badge className="bg-accent text-accent-foreground">UNLOCKED</Badge>,
    classes: "memory-card hover:border-accent/80 hover:shadow-accent/40",
    titleClass: "text-accent"
  },
  completed: {
    icon: <CheckCircle className="h-6 w-6 text-primary" />,
    badge: <Badge className="bg-primary/80 text-primary-foreground">RESTORED</Badge>,
    classes: "border-primary/30 bg-primary/10",
    titleClass: "text-primary"
  },
};

export function LevelCard({ puzzle, status }: LevelCardProps) {
  const { icon, badge, classes, titleClass } = statusMap[status];

  const CardContent = () => (
    <Card className={cn("flex flex-col justify-between h-full", classes)}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className={cn("text-xl font-headline", titleClass)}>{puzzle.name}</CardTitle>
          {icon}
        </div>
        <CardDescription className="font-code">{puzzle.description}</CardDescription>
      </CardHeader>
      <CardFooter>
        {badge}
      </CardFooter>
    </Card>
  );

  if (status === 'locked') {
    return <CardContent />;
  }

  return (
    <Link href={`/game/${puzzle.id}`} className="block h-full">
      <CardContent />
    </Link>
  );
}
