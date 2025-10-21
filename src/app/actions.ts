"use server";

import { z } from "zod";
import { detectDuplicateApplications } from "@/ai/flows/detect-duplicate-applications";
import { addApplication, getAllApplications, getApplicationById } from "@/lib/data";
import { ApplicationSchema } from "@/lib/schema";

export async function submitApplication(values: z.infer<typeof ApplicationSchema>) {
  try {
    const validatedData = ApplicationSchema.parse(values);
    
    // Use getAllApplications which includes previous and newly submitted ones
    const allApps = getAllApplications();

    const result = await detectDuplicateApplications({
      applicationData: JSON.stringify(validatedData),
      previousApplications: allApps.map(app => JSON.stringify(app)),
    });

    if (result.isDuplicate) {
      return {
        success: false,
        isDuplicate: true,
        duplicateDetails: result.duplicateDetails || "একটি সদৃশ আবেদন পাওয়া গেছে।",
        message: "Duplicate Application Detected",
      };
    }

    const newApplicationId = addApplication(validatedData);

    return {
      success: true,
      message: "Application submitted successfully!",
      applicationId: newApplicationId,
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


export async function findApplicationById(id: string) {
    try {
        const application = getApplicationById(id);
        if (application) {
            return {
                application,
                notFound: false,
            };
        }
        return {
            notFound: true,
        }
    } catch(error) {
        console.error("Error finding application:", error);
        return {
             notFound: true,
             error: "An error occurred while fetching the application."
        }
    }
}
