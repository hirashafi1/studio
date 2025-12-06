'use server';

/**
 * @fileOverview Flow for generating a professional summary for the 'About' page using GenAI.
 *
 * - generateProfileSummary - A function that generates a professional summary.
 * - GenerateProfileSummaryInput - The input type for the generateProfileSummary function.
 * - GenerateProfileSummaryOutput - The return type for the generateProfileSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProfileSummaryInputSchema = z.object({
  profession: z.string().describe('Your profession (e.g., Software Engineer, Educator).'),
  experience: z.string().describe('Years of experience (e.g., 7+ years).'),
  education: z.string().describe('Your education (e.g., Master’s in Computer Science).'),
  skills: z.string().describe('A comma-separated list of your skills.'),
});

export type GenerateProfileSummaryInput = z.infer<typeof GenerateProfileSummaryInputSchema>;

const GenerateProfileSummaryOutputSchema = z.object({
  summary: z.string().describe('A professional summary generated based on the input.'),
});

export type GenerateProfileSummaryOutput = z.infer<typeof GenerateProfileSummaryOutputSchema>;

export async function generateProfileSummary(input: GenerateProfileSummaryInput): Promise<GenerateProfileSummaryOutput> {
  return generateProfileSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProfileSummaryPrompt',
  input: {schema: GenerateProfileSummaryInputSchema},
  output: {schema: GenerateProfileSummaryOutputSchema},
  prompt: `You are a professional resume writer. Generate a compelling professional summary for an "About" page based on the following information:

Profession: {{{profession}}}
Experience: {{{experience}}}
Education: {{{education}}}
Skills: {{{skills}}}

The summary should be concise and highlight key achievements and expertise.
`,
});

const generateProfileSummaryFlow = ai.defineFlow(
  {
    name: 'generateProfileSummaryFlow',
    inputSchema: GenerateProfileSummaryInputSchema,
    outputSchema: GenerateProfileSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
