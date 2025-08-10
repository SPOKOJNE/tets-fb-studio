'use server';
/**
 * @fileOverview Flow for initiating AI training and fine-tuning processes using uploaded knowledge base.
 *
 * - aiTrainingFineTuning - A function that handles the AI training and fine-tuning process.
 * - AiTrainingFineTuningInput - The input type for the aiTrainingFineTuning function.
 * - AiTrainingFineTuningOutput - The return type for the aiTrainingFineTuning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTrainingFineTuningInputSchema = z.object({
  knowledgeBaseDataUri: z
    .string()
    .describe(
      "A data URI representing the knowledge base file, that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  trainingInstructions: z
    .string()
    .describe('Specific instructions for the AI training and fine-tuning process.'),
});
export type AiTrainingFineTuningInput = z.infer<typeof AiTrainingFineTuningInputSchema>;

const AiTrainingFineTuningOutputSchema = z.object({
  trainingResult: z.string().describe('The result of the AI training and fine-tuning process.'),
});
export type AiTrainingFineTuningOutput = z.infer<typeof AiTrainingFineTuningOutputSchema>;

export async function aiTrainingFineTuning(input: AiTrainingFineTuningInput): Promise<AiTrainingFineTuningOutput> {
  return aiTrainingFineTuningFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTrainingFineTuningPrompt',
  input: {schema: AiTrainingFineTuningInputSchema},
  output: {schema: AiTrainingFineTuningOutputSchema},
  prompt: `You are an AI training and fine-tuning expert. Use the following knowledge base and training instructions to fine-tune the chatbot.

Knowledge Base: {{media url=knowledgeBaseDataUri}}

Training Instructions: {{{trainingInstructions}}}

Training Result: `,
});

const aiTrainingFineTuningFlow = ai.defineFlow(
  {
    name: 'aiTrainingFineTuningFlow',
    inputSchema: AiTrainingFineTuningInputSchema,
    outputSchema: AiTrainingFineTuningOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
