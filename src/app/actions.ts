
"use server";

import { z } from "zod";
import { detectDuplicateApplications } from "@/ai/flows/detect-duplicate-applications";
import { addApplication, getAllApplications, getApplicationById, updateStatus, getSubmittedApplications } from "@/lib/data";
import { ApplicationSchema } from "@/lib/schema";
import { ApplicationData, Status } from "@/lib/types";


export async function submitApplication(values: z.infer<typeof ApplicationSchema>, type: string) {
  try {
    const validatedData = ApplicationSchema.parse(values);
    
    const allApps = getAllApplications();

    const result = await detectDuplicateApplications({
      applicationData: JSON.stringify(validatedData),
      previousApplications: allApps.map(app => JSON.stringify(app)),
    });

    const newApplicationId = addApplication(validatedData, type);

    if (result.isDuplicate) {
      return {
        success: true,
        applicationId: newApplicationId,
        isDuplicate: true,
        duplicateDetails: result.duplicateDetails || "একটি সদৃশ আবেদন পাওয়া গেছে।",
        message: "Application submitted successfully, but a potential duplicate was detected.",
      };
    }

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


export async function getAllSubmittedApplications(): Promise<ApplicationData[]> {
    return getSubmittedApplications();
}

export async function updateApplicationStatus(id: string, status: Status): Promise<{success: boolean}> {
    try {
        updateStatus(id, status);
        return { success: true };
    } catch (error) {
        console.error("Error updating status:", error);
        return { success: false };
    }
}

