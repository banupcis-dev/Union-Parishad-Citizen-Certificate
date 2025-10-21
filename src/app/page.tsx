"use client";

import { useState } from "react";
import type { z } from "zod";
import { CircleCheck, FileWarning, LoaderCircle, Search, FilePlus2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TaxVerificationStep from "@/components/tax-verification-step";
import ApplicationForm from "@/components/application-form";
import SubmissionResult from "@/components/submission-result";
import ApplicationSearch from "@/components/application-search";
import type { ApplicationSchema } from "@/lib/schema";
import { submitApplication, findApplicationById } from "./actions";
import { Button } from "@/components/ui/button";

type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message?: string;
  success: boolean;
  applicationId?: string;
} | null;

export type ApplicationData = z.infer<typeof ApplicationSchema> & { id: string, submissionDate: string };


export default function Home() {
  const [step, setStep] = useState<"verification" | "form" | "submitting" | "result" | "search">("verification");
  const [formState, setFormState] = useState<FormState>(null);
  const [applicationData, setApplicationData] = useState<z.infer<typeof ApplicationSchema> | null>(null);
  const [selectedUnion, setSelectedUnion] = useState<string | null>(null);
  const [foundApplication, setFoundApplication] = useState<ApplicationData | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleTaxVerificationSuccess = () => {
    setStep("form");
  };

  const handleFormSubmit = async (data: z.infer<typeof ApplicationSchema>) => {
    setStep("submitting");
    setApplicationData(data);
    const result = await submitApplication(data);
    setFormState(result);
    if(result.success && result.applicationId) {
      const appWithDate = await findApplicationById(result.applicationId);
      if(!appWithDate.notFound) {
         setFoundApplication(appWithDate.application as ApplicationData);
      }
    }
    setStep("result");
  };
  
  const handleReset = () => {
    setStep("verification");
    setFormState(null);
    setApplicationData(null);
    setSelectedUnion(null);
    setFoundApplication(null);
    setSearchError(null);
  };

  const handleSearch = async (id: string) => {
    setSearchError(null);
    setFoundApplication(null);
    const result = await findApplicationById(id);
    if (result.notFound) {
      setSearchError("আপনার প্রদত্ত আইডি দিয়ে কোনো আবেদন পাওয়া যায়নি।");
    } else {
      setFoundApplication(result.application as ApplicationData);
    }
  };
  
  const getUnionNameInBengali = (unionEn: string) => {
    if (!unionEn) return "";
    return ` - ${unionEn}`;
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl">
        <Card className="w-full shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl md:text-3xl">
              নাগরিক সনদ পত্রের জন্য আবেদন
              {selectedUnion && getUnionNameInBengali(selectedUnion)}
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Application for Citizen Certificate
              {selectedUnion && ` - ${selectedUnion}`}
            </p>
          </CardHeader>
          <CardContent>
            {step === "verification" && (
                <div className="flex flex-col items-center">
                    <TaxVerificationStep onSuccess={handleTaxVerificationSuccess} />
                    <div className="mt-8 flex items-center gap-4">
                        <Button variant="outline" onClick={() => setStep("search")}>
                            <Search className="mr-2 h-4 w-4" />
                            আবেদন খুঁজুন
                        </Button>
                    </div>
              </div>
            )}
            {step === "form" && (
              <ApplicationForm onSubmit={handleFormSubmit} onUnionChange={setSelectedUnion} />
            )}
            {step === "submitting" && (
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                  <LoaderCircle className="h-12 w-12 animate-spin text-primary" />
                  <h2 className="font-headline text-xl font-semibold">আপনার আবেদন জমা দেওয়া হচ্ছে...</h2>
                  <p className="text-muted-foreground">অনুগ্রহপূর্বক অপেক্ষা করুন। আমরা আপনার তথ্য যাচাই করছি।</p>
              </div>
            )}
            {step === "result" && formState && (
               <SubmissionResult result={formState} onReset={handleReset} applicationData={foundApplication}/>
            )}
            {step === "search" && (
              <ApplicationSearch 
                onSearch={handleSearch} 
                foundApplication={foundApplication} 
                searchError={searchError} 
                onReset={handleReset}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
