import { GameHeader } from "@/components/game/GameHeader";
import { PuzzleDisplay } from "@/components/game/PuzzleDisplay";
import { puzzles } from "@/lib/puzzles";
import { notFound } from 'next/navigation';

type PuzzlePageProps = {
  params: {
    puzzleId: string;
  };
};

export async function generateStaticParams() {
    return puzzles.map((p) => ({ puzzleId: p.id }));
}

export default function PuzzlePage({ params }: PuzzlePageProps) {
  const puzzle = puzzles.find((p) => p.id === params.puzzleId);

  if (!puzzle) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      <GameHeader />
      <main className="flex-grow">
        <PuzzleDisplay puzzle={puzzle} />
      </main>
    </div>
  );
}
