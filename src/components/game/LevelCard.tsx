import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock, Unlock, CheckCircle } from "lucide-react";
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
    badge: <Badge variant="destructive">Locked</Badge>,
    classes: "border-destructive/20 bg-destructive/5 cursor-not-allowed",
    titleClass: "text-muted-foreground"
  },
  unlocked: {
    icon: <Unlock className="h-6 w-6 text-accent" />,
    badge: <Badge className="bg-accent text-accent-foreground">Unlocked</Badge>,
    classes: "border-accent/30 bg-accent/10 hover:border-accent hover:bg-accent/20 transition-all",
    titleClass: ""
  },
  completed: {
    icon: <CheckCircle className="h-6 w-6 text-green-500" />,
    badge: <Badge className="bg-green-500/80 text-primary-foreground">Completed</Badge>,
    classes: "border-green-500/30 bg-green-500/10",
    titleClass: "text-green-400"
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
        <CardDescription>{puzzle.description}</CardDescription>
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
