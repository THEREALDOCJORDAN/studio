'use server';

/**
 * @fileOverview Suggests alternative materials for clothing designs.
 *
 * - suggestMaterials - A function that suggests alternative materials for clothing designs.
 * - MaterialSuggestionInput - The input type for the suggestMaterials function.
 * - MaterialSuggestionOutput - The return type for the suggestMaterials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MaterialSuggestionInputSchema = z.object({
  designDescription: z
    .string()
    .describe('A description of the clothing design.'),
  currentMaterial: z
    .string()
    .describe('The current material used for the design.'),
});
export type MaterialSuggestionInput = z.infer<typeof MaterialSuggestionInputSchema>;

const MaterialSuggestionOutputSchema = z.object({
  suggestedMaterials: z
    .array(z.string())
    .describe('An array of suggested alternative materials.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the material suggestions.'),
});
export type MaterialSuggestionOutput = z.infer<typeof MaterialSuggestionOutputSchema>;

export async function suggestMaterials(
  input: MaterialSuggestionInput
): Promise<MaterialSuggestionOutput> {
  return suggestMaterialsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'materialSuggestionPrompt',
  input: {schema: MaterialSuggestionInputSchema},
  output: {schema: MaterialSuggestionOutputSchema},
  prompt: `You are a fashion design assistant, skilled in suggesting alternative materials for clothing designs.

You will take the design description and current material and suggest alternative materials that could be used.

Design Description: {{{designDescription}}}
Current Material: {{{currentMaterial}}}

Consider the properties of the current material and suggest alternatives that offer different characteristics, such as texture, weight, drape, durability, cost, and environmental impact.
Explain your reasoning for each suggestion.

Format your response as follows:

Suggested Materials:
- [Material 1] - [Reasoning]
- [Material 2] - [Reasoning]
- [Material 3] - [Reasoning]

Reasoning: [Overall reasoning for the suggestions.]`,
});

const suggestMaterialsFlow = ai.defineFlow(
  {
    name: 'suggestMaterialsFlow',
    inputSchema: MaterialSuggestionInputSchema,
    outputSchema: MaterialSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
