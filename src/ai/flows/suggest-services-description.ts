'use server';

/**
 * @fileOverview AI-powered service description generator.
 *
 * This file defines a Genkit flow that suggests descriptions for services
 * offered on a 'Services' page. It takes a service name as input and
 * returns a generated description. This flow enhances the creation of
 * engaging content, highlighting the value of each service.
 *
 * @interface SuggestServicesDescriptionInput - Input type for the suggestServicesDescription function.
 * @interface SuggestServicesDescriptionOutput - Output type for the suggestServicesDescription function.
 * @function suggestServicesDescription - The function that initiates the service description generation process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestServicesDescriptionInputSchema = z.object({
  serviceName: z.string().describe('The name of the service to describe.'),
});

export type SuggestServicesDescriptionInput = z.infer<
  typeof SuggestServicesDescriptionInputSchema
>;

const SuggestServicesDescriptionOutputSchema = z.object({
  serviceDescription: z.string().describe('The generated description for the service.'),
});

export type SuggestServicesDescriptionOutput = z.infer<
  typeof SuggestServicesDescriptionOutputSchema
>;

export async function suggestServicesDescription(
  input: SuggestServicesDescriptionInput
): Promise<SuggestServicesDescriptionOutput> {
  return suggestServicesDescriptionFlow(input);
}

const suggestServicesDescriptionPrompt = ai.definePrompt({
  name: 'suggestServicesDescriptionPrompt',
  input: {schema: SuggestServicesDescriptionInputSchema},
  output: {schema: SuggestServicesDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling service descriptions.

  Based on the service name provided, generate a concise and engaging description that highlights the value and benefits of the service.

  Service Name: {{{serviceName}}}
  `,
});

const suggestServicesDescriptionFlow = ai.defineFlow(
  {
    name: 'suggestServicesDescriptionFlow',
    inputSchema: SuggestServicesDescriptionInputSchema,
    outputSchema: SuggestServicesDescriptionOutputSchema,
  },
  async input => {
    const {output} = await suggestServicesDescriptionPrompt(input);
    return output!;
  }
);
