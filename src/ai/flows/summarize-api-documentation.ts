'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing API documentation.
 *
 * The flow takes API documentation as input and returns a summary of its key functionalities and parameters.
 *
 * @file Exports:
 *   - summarizeApiDocumentation: An async function that takes API documentation as input and returns a summary.
 *   - SummarizeApiDocumentationInput: The input type for the summarizeApiDocumentation function.
 *   - SummarizeApiDocumentationOutput: The output type for the summarizeApiDocumentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeApiDocumentationInputSchema = z.object({
  apiDocumentation: z
    .string()
    .describe('The complete documentation of the API to be summarized.'),
});
export type SummarizeApiDocumentationInput = z.infer<typeof SummarizeApiDocumentationInputSchema>;

const SummarizeApiDocumentationOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the API documentation, highlighting key functionalities and parameters.'
    ),
});
export type SummarizeApiDocumentationOutput = z.infer<typeof SummarizeApiDocumentationOutputSchema>;

export async function summarizeApiDocumentation(
  input: SummarizeApiDocumentationInput
): Promise<SummarizeApiDocumentationOutput> {
  return summarizeApiDocumentationFlow(input);
}

const summarizeApiDocumentationPrompt = ai.definePrompt({
  name: 'summarizeApiDocumentationPrompt',
  input: {schema: SummarizeApiDocumentationInputSchema},
  output: {schema: SummarizeApiDocumentationOutputSchema},
  prompt: `You are an expert API documentation summarizer. Your task is to provide a concise and informative summary of the given API documentation.

  Focus on extracting and summarizing the key functionalities, endpoints, parameters, and overall purpose of the API.
  The summary should be comprehensive enough for a developer to quickly understand the API's usage without having to read the entire documentation.

  API Documentation: {{{apiDocumentation}}} `,
});

const summarizeApiDocumentationFlow = ai.defineFlow(
  {
    name: 'summarizeApiDocumentationFlow',
    inputSchema: SummarizeApiDocumentationInputSchema,
    outputSchema: SummarizeApiDocumentationOutputSchema,
  },
  async input => {
    const {output} = await summarizeApiDocumentationPrompt(input);
    return output!;
  }
);
