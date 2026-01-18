
import type { z } from "zod";
import type { ApplicationSchema, HeirSchema } from "./schema";

export type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message: string;
  success: boolean;
  applicationId?: string;
  errors?: z.ZodError['errors'];
} | null;

export type Status = "Pending" | "Approved" | "Rejected";

export type Heir = z.infer<typeof HeirSchema>;

export type ApplicationData = z.infer<typeof ApplicationSchema> & {
  id: string;
  submissionDate: string;
  status: Status;
  certificate_type?: string;
};

export type AddressInfo = {
  ward: string;
  union: string;
  union_bn: string;
  upazila: string;
  district: string;
}

export type TransactionData = {
  applicationId: string;
  amount: number;
  paymentMethod: 'cash' | 'online';
  discountGiven: boolean;
  transactionDate: any; // serverTimestamp
  unionInfo: AddressInfo | null;
}
