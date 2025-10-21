'use server';

/**
 * @fileOverview Flow to detect duplicate citizen certificate applications.
 *
 * - detectDuplicateApplications - A function that checks for duplicate applications.
 * - DetectDuplicateApplicationsInput - The input type for the detectDuplicateApplications function.
 * - DetectDuplicateApplicationsOutput - The return type for the detectDuplicateApplications function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDuplicateApplicationsInputSchema = z.object({
  applicationData: z.string().describe('The complete application data as a JSON string.'),
  previousApplications: z
    .array(z.string())
    .describe('A list of previous application data as JSON strings.'),
});
export type DetectDuplicateApplicationsInput = z.infer<
  typeof DetectDuplicateApplicationsInputSchema
>;

const DetectDuplicateApplicationsOutputSchema = z.object({
  isDuplicate: z
    .boolean()
    .describe(
      'Whether the current application is a duplicate of any previous applications.'
    ),
  duplicateDetails: z
    .string()
    .optional()
    .describe('Details of the duplicate application, if any.'),
});
export type DetectDuplicateApplicationsOutput = z.infer<
  typeof DetectDuplicateApplicationsOutputSchema
>;

export async function detectDuplicateApplications(
  input: DetectDuplicateApplicationsInput
): Promise<DetectDuplicateApplicationsOutput> {
  return detectDuplicateApplicationsFlow(input);
}

const detectDuplicateApplicationsPrompt = ai.definePrompt({
  name: 'detectDuplicateApplicationsPrompt',
  input: {schema: DetectDuplicateApplicationsInputSchema},
  output: {schema: DetectDuplicateApplicationsOutputSchema},
  prompt: `You are an expert at detecting duplicate applications.

You are given a new citizen certificate application and a list of previous applications.
Your task is to determine if the new application is a duplicate of any of the previous applications.

New Application Data: {{{applicationData}}}

Previous Applications:
{{#each previousApplications}}
  - {{{this}}}
{{/each}}

Consider the name, birth date, address and other details to determine if they are for the same person.

Return whether it's a duplicate and, if so, the details of why it's a duplicate.
`,
});

const detectDuplicateApplicationsFlow = ai.defineFlow(
  {
    name: 'detectDuplicateApplicationsFlow',
    inputSchema: DetectDuplicateApplicationsInputSchema,
    outputSchema: DetectDuplicateApplicationsOutputSchema,
  },
  async input => {
    const {output} = await detectDuplicateApplicationsPrompt(input);
    return output!;
  }
);
