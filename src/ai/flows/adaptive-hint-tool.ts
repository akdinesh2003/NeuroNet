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
  const MAX_RETRIES = 3;
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      console.log(`Attempt ${i + 1} to get an adaptive hint.`);
      const result = await adaptiveHintFlow(input);
      if (result && result.hint) {
        return result;
      }
      console.warn(`Attempt ${i + 1} returned an empty or invalid hint.`);
    } catch (error) {
      console.error(`Attempt ${i + 1} failed:`, error);
      if (i === MAX_RETRIES - 1) {
        throw new Error('Failed to generate a hint after multiple attempts.');
      }
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }
  throw new Error('Exited hint generation loop unexpectedly.');
}

const adaptiveHintPrompt = ai.definePrompt({
  name: 'adaptiveHintPrompt',
  input: {schema: AdaptiveHintInputSchema},
  output: {schema: AdaptiveHintOutputSchema},
  prompt: `
    You are a puzzle master providing a hint for this puzzle: {{puzzleName}}.
    Player's progress: {{playerProgress}}.
    Current puzzle state: {{puzzleState}}.
    Give a short, cryptic hint to guide the player. Do not solve it for them.
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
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
