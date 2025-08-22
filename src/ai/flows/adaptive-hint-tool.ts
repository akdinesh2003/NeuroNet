'use server';

/**
 * @fileOverview Provides adaptive hints to players based on their progress and puzzle state.
 *
 * - getAdaptiveHint - A function that generates hints for the puzzle.
 * - AdaptiveHintInput - The input type for the getAdaptiveHint function.
 * - AdaptiveHintOutput - The return type for the getAdaptiveHint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdaptiveHintInputSchema = z.object({
  puzzleName: z.string().describe('The name of the puzzle the player is solving.'),
  playerProgress: z.string().describe('A description of the player current progress in solving the puzzle, including previous actions and attempts.'),
  puzzleState: z.string().describe('The current state of the puzzle, including the arrangement of elements, available moves, and any relevant game variables.'),
});
export type AdaptiveHintInput = z.infer<typeof AdaptiveHintInputSchema>;

const AdaptiveHintOutputSchema = z.object({
  hint: z.string().describe('A hint to help the player solve the puzzle, without giving away the solution.'),
});
export type AdaptiveHintOutput = z.infer<typeof AdaptiveHintOutputSchema>;

export async function getAdaptiveHint(input: AdaptiveHintInput): Promise<AdaptiveHintOutput> {
  return adaptiveHintFlow(input);
}

const adaptiveHintPrompt = ai.definePrompt({
  name: 'adaptiveHintPrompt',
  input: {schema: AdaptiveHintInputSchema},
  output: {schema: AdaptiveHintOutputSchema, format: 'json'},
  prompt: `You are an expert puzzle master, skilled at providing helpful hints without giving away the solution.

A player is currently stuck on the puzzle named "{{puzzleName}}".

Here is a description of the player's progress so far: {{playerProgress}}

Here is the current state of the puzzle: {{puzzleState}}

Provide a single, concise hint that guides the player towards the solution without revealing it directly. The hint should be actionable and relevant to the player's current situation. Focus on suggesting a next step or a new perspective that the player may not have considered. Your response must be in the format specified in the output schema.
`,
});

const adaptiveHintFlow = ai.defineFlow(
  {
    name: 'adaptiveHintFlow',
    inputSchema: AdaptiveHintInputSchema,
    outputSchema: AdaptiveHintOutputSchema,
  },
  async input => {
    const {output} = await adaptiveHintPrompt(input);
    return output!;
  }
);
