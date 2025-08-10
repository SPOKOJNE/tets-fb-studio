'use server';

/**
 * @fileOverview This file implements the reasoning augmentation flow.
 *
 * - reasoningAugmentation - A function that handles the reasoning augmentation process.
 * - ReasoningAugmentationInput - The input type for the reasoningAugmentation function.
 * - ReasoningAugmentationOutput - The return type for the reasoningAugmentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReasoningAugmentationInputSchema = z.object({
  query: z.string().describe('The user query.'),
  knowledgeBase: z.string().describe('The knowledge base to use for answering the query.'),
});
export type ReasoningAugmentationInput = z.infer<typeof ReasoningAugmentationInputSchema>;

const ReasoningAugmentationOutputSchema = z.object({
  answer: z.string().describe('The answer to the query, augmented with relevant facts from the knowledge base.'),
});
export type ReasoningAugmentationOutput = z.infer<typeof ReasoningAugmentationOutputSchema>;

export async function reasoningAugmentation(input: ReasoningAugmentationInput): Promise<ReasoningAugmentationOutput> {
  return reasoningAugmentationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reasoningAugmentationPrompt',
  input: {schema: ReasoningAugmentationInputSchema},
  output: {schema: ReasoningAugmentationOutputSchema},
  prompt: `You are an AI assistant that answers questions based on a provided knowledge base.

Knowledge Base:
{{knowledgeBase}}

Query: {{query}}

Answer: Provide a concise and accurate answer to the query. Only add facts from the knowledge base if they are relevant to answering the query.`,
});

const reasoningAugmentationFlow = ai.defineFlow(
  {
    name: 'reasoningAugmentationFlow',
    inputSchema: ReasoningAugmentationInputSchema,
    outputSchema: ReasoningAugmentationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
