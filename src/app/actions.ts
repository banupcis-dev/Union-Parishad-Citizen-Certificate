"use server";

import { z } from "zod";
import { detectDuplicateApplications } from "@/ai/flows/detect-duplicate-applications";
import { previousApplications } from "@/lib/data";
import { ApplicationSchema } from "@/lib/schema";

export async function submitApplication(values: z.infer<typeof ApplicationSchema>) {
  try {
    const validatedData = ApplicationSchema.parse(values);

    const result = await detectDuplicateApplications({
      applicationData: JSON.stringify(validatedData),
      previousApplications: previousApplications.map(app => JSON.stringify(app)),
    });

    if (result.isDuplicate) {
      return {
        success: false,
        isDuplicate: true,
        duplicateDetails: result.duplicateDetails || "একটি সদৃশ আবেদন পাওয়া গেছে।",
        message: "Duplicate Application Detected",
      };
    }

    // Here you would typically save the application to a database.
    // For this example, we'll just return a success message.

    return {
      success: true,
      message: "Application submitted successfully!",
    };

  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "Validation failed.",
        errors: error.flatten().fieldErrors,
      };
    }
    console.error("Error submitting application:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
