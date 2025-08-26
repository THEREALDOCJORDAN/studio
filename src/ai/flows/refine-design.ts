'use server';

/**
 * @fileOverview This file defines a Genkit flow for refining clothing designs based on user input.
 *
 * It includes:
 * - refineDesign: An async function to refine the clothing design.
 * - RefineDesignInput: The input type for the refineDesign function.
 * - RefineDesignOutput: The output type for the refineDesign function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineDesignInputSchema = z.object({
  designDataUri: z
    .string()
    .describe(
      "A clothing design, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userInput: z.string().describe('User input to refine the clothing design.'),
});
export type RefineDesignInput = z.infer<typeof RefineDesignInputSchema>;

const RefineDesignOutputSchema = z.object({
  refinedDesign: z
    .string()
    .describe(
      'The refined clothing design, as a data URI with MIME type and Base64 encoding.'
    ),
});
export type RefineDesignOutput = z.infer<typeof RefineDesignOutputSchema>;

export async function refineDesign(input: RefineDesignInput): Promise<RefineDesignOutput> {
  return refineDesignFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineDesignPrompt',
  input: {schema: RefineDesignInputSchema},
  output: {schema: RefineDesignOutputSchema},
  prompt: `You are an AI expert in refining clothing designs. Based on the user's input, refine the provided clothing design.

Clothing Design: {{media url=designDataUri}}
User Input: {{{userInput}}}

Refined Design:`, // The prompt should request a data URI for the refined design.
});

const refineDesignFlow = ai.defineFlow(
  {
    name: 'refineDesignFlow',
    inputSchema: RefineDesignInputSchema,
    outputSchema: RefineDesignOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
