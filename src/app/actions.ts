'use server';

import { explainApi } from '@/ai/flows/explain-api';
import { summarizeApiDocumentation } from '@/ai/flows/summarize-api-documentation';
import { z } from 'zod';

type ExplainState = {
  result?: string;
  error?: string;
};

export async function handleExplainApi(
  prevState: ExplainState,
  formData: FormData
): Promise<ExplainState> {
  const schema = z.object({
    prompt: z.string().min(1, 'Prompt cannot be empty.'),
  });

  const validatedFields = schema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.errors.map((e) => e.message).join(', '),
    };
  }

  try {
    const result = await explainApi(validatedFields.data.prompt);
    return { result };
  } catch (e: any) {
    return {
      error: e.message || 'An unexpected error occurred.',
    };
  }
}

type SummarizeState = {
  result?: { summary: string };
  error?: string;
};

export async function handleSummarizeApi(
  prevState: SummarizeState,
  formData: FormData
): Promise<SummarizeState> {
  const schema = z.object({
    documentation: z.string().min(1),
  });

  const validatedFields = schema.safeParse({
    documentation: formData.get('documentation'),
  });

  if (!validatedFields.success) {
    return { error: 'Invalid documentation provided.' };
  }
  
  try {
    const result = await summarizeApiDocumentation({
      apiDocumentation: validatedFields.data.documentation,
    });
    return { result };
  } catch (e: any) {
    return {
      error: e.message || 'An unexpected error occurred.',
    };
  }
}
