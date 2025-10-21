import type { z } from "zod";
import type { ApplicationSchema } from "./schema";

export type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message?: string;
  success: boolean;
  applicationId?: string;
} | null;

export type Status = "Pending" | "Approved" | "Rejected";

export type ApplicationData = z.infer<typeof ApplicationSchema> & {
  id: string;
  submissionDate: string;
  status: Status;
};
