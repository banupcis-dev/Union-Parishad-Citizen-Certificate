
"use client";

import { CircleCheck, FileWarning, RefreshCcw, Copy, Printer } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useToast } from "@/hooks/use-toast";
import type { ApplicationData, FormState } from "@/lib/types";
import { ApplicationDetails } from "./application-details";
import { WarishCertificate } from "./warish-certificate";
import { NationalityCertificate } from "./nationality-certificate";


interface SubmissionResultProps {
  result: FormState;
  onReset: () => void;
  applicationData: ApplicationData | null;
  applicationType: string | null;
}

export default function SubmissionResult({ result, onReset, applicationData, applicationType }: SubmissionResultProps) {
  if (!result) return null;
  const { toast } = useToast();

  const copyToClipboard = () => {
    if (applicationData?.id) {
      navigator.clipboard.writeText(applicationData.id);
      toast({
        title: "কপি করা হয়েছে",
        description: "আবেদন আইডি ক্লিপবোর্ডে কপি করা হয়েছে।",
      });
    }
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  const getUnionParishadAddress = () => {
    if (!applicationData || !applicationData.permanent_address) return "";
    const { union, upazila, district } = applicationData.permanent_address;
    const unionName = union.split(' / ')[0];
    return `${unionName} ইউনিয়ন পরিষদ, ${upazila}, ${district}`;
  }
  
  const renderCertificate = () => {
    if (!applicationData) return null;
    
    if (applicationType === 'warish' || applicationType === 'inheritance') {
        return <WarishCertificate applicationData={applicationData} />;
    }
    
    if (applicationType === 'nationality') {
        return <NationalityCertificate applicationData={applicationData} />;
    }

    // Fallback to application details if no specific certificate component matches
    return <ApplicationDetails applicationData={applicationData} />;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 text-center">
      {result.success && applicationData ? (
        <>
          <div className="no-print">
            <CircleCheck className="h-16 w-16 text-green-500 mx-auto" />
            <h2 className="font-headline text-2xl font-bold mt-4">আবেদন সফলভাবে জমা হয়েছে!</h2>
            <p className="max-w-md text-muted-foreground">
              আপনার সনদপত্রের আবেদন সফলভাবে জমা দেওয়া হয়েছে।
            </p>
            <div className="mt-4 font-semibold text-lg">{getUnionParishadAddress()}</div>
            <p className="max-w-md text-muted-foreground">
              আপনার আবেদন আইডি নিচে দেওয়া হলো।
            </p>
             <div className="mt-2 flex items-center gap-2 rounded-md border bg-muted p-3">
              <span className="font-mono text-lg font-bold text-primary">{applicationData.id}</span>
              <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                <Copy className="h-5 w-5" />
                <span className="sr-only">Copy ID</span>
              </Button>
            </div>
          </div>
          <div id="printable-area">
            {renderCertificate()}
          </div>
        </>
      ) : result.isDuplicate ? (
        <div className="no-print">
          <FileWarning className="h-16 w-16 text-yellow-500 mx-auto" />
          <h2 className="font-headline text-2xl font-bold mt-4">সদৃশ আবেদন শনাক্ত হয়েছে</h2>
          <p className="max-w-md text-muted-foreground">
            আমাদের সিস্টেম একটি বিদ্যমান আবেদনের সাথে আপনার জমা দেওয়া তথ্যের মিল খুঁজে পেয়েছে।
          </p>
          <Card className="mt-4 w-full max-w-md text-left">
            <CardHeader>
              <CardTitle className="font-headline text-lg">সদৃশ আবেদনের বিবরণ</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {result.duplicateDetails || "একটি বিদ্যমান আবেদন পাওয়া গেছে।"}
              </p>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="no-print">
          <FileWarning className="h-16 w-16 text-destructive mx-auto" />
          <h2 className="font-headline text-2xl font-bold mt-4">একটি ত্রুটি ঘটেছে</h2>
          <p className="max-w-md text-muted-foreground">
            {result.message || "আপনার আবেদন জমা দেওয়ার সময় একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"}
          </p>
        </div>
      )}
      <div className="flex gap-4 mt-6 no-print">
         <Button onClick={onReset}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            নতুন আবেদন করুন
          </Button>
        {result.success && applicationData && (
            <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                প্রিন্ট করুন
            </Button>
        )}
      </div>
    </div>
  );
}

