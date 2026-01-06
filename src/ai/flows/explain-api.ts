// Define the AI flow for explaining Mastercard API functionality using GenAI.
'use server';
/**
 * @fileOverview A Genkit flow that explains Mastercard API functionality using a GenAI model.
 *
 * - explainApi - A function that takes a prompt and returns an explanation of the API functionality.
 * - ExplainApiInput - The input type for the explainApi function, which is a string prompt.
 * - ExplainApiOutput - The output type for the explainApi function, which is a string explanation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainApiInputSchema = z.string().describe('The prompt to explain the API functionality.');
export type ExplainApiInput = z.infer<typeof ExplainApiInputSchema>;

const ExplainApiOutputSchema = z.string().describe('The explanation of the API functionality.');
export type ExplainApiOutput = z.infer<typeof ExplainApiOutputSchema>;

export async function explainApi(prompt: ExplainApiInput): Promise<ExplainApiOutput> {
  return explainApiFlow(prompt);
}

const explainApiPrompt = ai.definePrompt({
  name: 'explainApiPrompt',
  input: {schema: ExplainApiInputSchema},
  output: {schema: ExplainApiOutputSchema},
  prompt: `You are an expert in Mastercard APIs. Explain the functionality of the API based on the following prompt: {{{$input}}}`,
});

const explainApiFlow = ai.defineFlow(
  {
    name: 'explainApiFlow',
    inputSchema: ExplainApiInputSchema,
    outputSchema: ExplainApiOutputSchema,
  },
  async input => {
    const {output} = await explainApiPrompt(input);
    return output!;
  }
);
