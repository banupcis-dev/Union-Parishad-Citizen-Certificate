"use client";

import { useState } from "react";
import type { z } from "zod";
import { CircleCheck, FileWarning, LoaderCircle } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TaxVerificationStep from "@/components/tax-verification-step";
import ApplicationForm from "@/components/application-form";
import SubmissionResult from "@/components/submission-result";
import type { ApplicationSchema } from "@/lib/schema";
import { submitApplication } from "./actions";

type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message?: string;
  success: boolean;
} | null;

export default function Home() {
  const [step, setStep] = useState<"verification" | "form" | "submitting" | "result">("verification");
  const [formState, setFormState] = useState<FormState>(null);
  const [applicationData, setApplicationData] = useState<z.infer<typeof ApplicationSchema> | null>(null);

  const handleTaxVerificationSuccess = () => {
    setStep("form");
  };

  const handleFormSubmit = async (data: z.infer<typeof ApplicationSchema>) => {
    setStep("submitting");
    setApplicationData(data);
    const result = await submitApplication(data);
    setFormState(result);
    setStep("result");
  };
  
  const handleReset = () => {
    setStep("verification");
    setFormState(null);
    setApplicationData(null);
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl">
        <Card className="w-full shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl md:text-3xl">
              নাগরিক সনদ পত্রের জন্য আবেদন
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Application for Citizen Certificate
            </p>
          </CardHeader>
          <CardContent>
            {step === "verification" && (
              <TaxVerificationStep onSuccess={handleTaxVerificationSuccess} />
            )}
            {step === "form" && (
              <ApplicationForm onSubmit={handleFormSubmit} />
            )}
            {step === "submitting" && (
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                  <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                  <h2 className="font-headline text-xl font-semibold">আপনার আবেদন জমা দেওয়া হচ্ছে...</h2>
                  <p className="text-muted-foreground">অনুগ্রহপূর্বক অপেক্ষা করুন। আমরা আপনার তথ্য যাচাই করছি।</p>
              </div>
            )}
            {step === "result" && formState && (
               <SubmissionResult result={formState} onReset={handleReset} />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
