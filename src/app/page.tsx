"use client";

import { useState } from "react";
import type { z } from "zod";
import { Search } from "lucide-react";
import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import TaxVerificationStep from "@/components/tax-verification-step";
import ApplicationForm from "@/components/application-form";
import SubmissionResult from "@/components/submission-result";
import ApplicationSearch from "@/components/application-search";
import { ApplicationSchema } from "@/lib/schema";
import { submitApplication, findApplicationById } from "./actions";
import { Button } from "@/components/ui/button";
import type { ApplicationData, FormState } from "@/lib/types";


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
      if(!appWithDate.notFound && appWithDate.application) {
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
  
  const handleNewApplication = () => {
    setStep("form");
    setFormState(null);
    setApplicationData(null);
    // Keep selectedUnion
    setFoundApplication(null);
    setSearchError(null);
  };

  const handleSearch = async (id: string) => {
    setSearchError(null);
    setFoundApplication(null);
    const result = await findApplicationById(id);
    if (result.notFound || !result.application) {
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
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 p-4 sm:p-6 md:p-8 main-container">
      <div className="w-full max-w-5xl">
        <Card className="w-full shadow-2xl print-container">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl md:text-3xl">
              ওয়ারিশ সনদের জন্য আবেদন করুন
              {selectedUnion && getUnionNameInBengali(selectedUnion)}
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Application for Successor Certificate
              {selectedUnion && ` - ${selectedUnion}`}
            </p>
             <div className="text-center pt-2">
                 <Button variant="outline" size="sm" asChild>
                   <Link href="/unmarried-certificate">অবিবাহিত সনদের আবেদন</Link>
                </Button>
            </div>
          </CardHeader>
          <CardContent>
            {step === "verification" && (
                <div className="flex flex-col items-center">
                    <TaxVerificationStep onSuccess={handleTaxVerificationSuccess} />
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                        <Button variant="outline" onClick={() => setStep("search")}>
                            <Search className="mr-2 h-4 w-4" />
                            আবেদন খুঁজুন
                        </Button>
                         <Button variant="outline" asChild>
                           <Link href="/admin/dashboard">অ্যাডমিন প্যানেল</Link>
                        </Button>
                         <Button variant="outline" asChild>
                           <Link href="/applications">সকল আবেদন</Link>
                        </Button>
                    </div>
              </div>
            )}
            {step === "form" && (
              <ApplicationForm onSubmit={handleFormSubmit} onUnionChange={setSelectedUnion} />
            )}
            {step === "submitting" && (
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                  <h2 className="font-headline text-xl font-semibold">আপনার আবেদন জমা দেওয়া হচ্ছে...</h2>
                  <p className="text-muted-foreground">অনুগ্রহপূর্বক অপেক্ষা করুন। আমরা আপনার তথ্য যাচাই করছি।</p>
              </div>
            )}
            {step === "result" && formState && (
               <SubmissionResult result={formState} onReset={handleNewApplication} applicationData={foundApplication}/>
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
