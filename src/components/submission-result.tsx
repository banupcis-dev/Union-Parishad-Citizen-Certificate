"use client";

import { CircleCheck, FileWarning, RefreshCcw, Copy } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { useToast } from "@/hooks/use-toast";
import type { ApplicationData } from "@/app/page";

type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message?: string;
  success: boolean;
  applicationId?: string;
} | null;

interface SubmissionResultProps {
  result: FormState;
  onReset: () => void;
  applicationData: ApplicationData | null;
}

export default function SubmissionResult({ result, onReset, applicationData }: SubmissionResultProps) {
  if (!result) return null;
  const { toast } = useToast();

  const copyToClipboard = () => {
    if (result?.applicationId) {
      navigator.clipboard.writeText(result.applicationId);
      toast({
        title: "কপি করা হয়েছে",
        description: "আবেদন আইডি ক্লিপবোর্ডে কপি করা হয়েছে।",
      });
    }
  };
  
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 15);
    return date.toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 text-center">
      {result.success ? (
        <>
          <CircleCheck className="h-16 w-16 text-green-500" />
          <h2 className="font-headline text-2xl font-bold">আবেদন সফলভাবে জমা হয়েছে!</h2>
          <p className="max-w-md text-muted-foreground">
            আপনার নাগরিক সনদপত্রের আবেদন সফলভাবে জমা দেওয়া হয়েছে। পরবর্তী তথ্যের জন্য আপনার সাথে যোগাযোগ করা হবে।
          </p>
          {result.applicationId && (
            <Card className="mt-4 w-full max-w-md text-left">
              <CardHeader>
                <CardTitle className="font-headline text-lg">আপনার আবেদন আইডি</CardTitle>
                <CardDescription>ভবিষ্যতে আবেদনের অবস্থা জানতে এই আইডি ব্যবহার করুন।</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between rounded-md bg-muted p-3">
                  <span className="font-mono text-lg font-semibold text-primary">{result.applicationId}</span>
                  <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                    <Copy className="h-5 w-5" />
                  </Button>
                </div>
                 <div className="mt-4 space-y-2 text-sm">
                  <p><strong>আবেদন জমা দেওয়ার তারিখ:</strong> {new Date().toLocaleDateString('bn-BD')}</p>
                  <p><strong>সনদপত্র পাওয়ার সম্ভাব্য তারিখ:</strong> {getDeliveryDate()}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </>
      ) : result.isDuplicate ? (
        <>
          <FileWarning className="h-16 w-16 text-yellow-500" />
          <h2 className="font-headline text-2xl font-bold">সদৃশ আবেদন শনাক্ত হয়েছে</h2>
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
        </>
      ) : (
        <>
          <FileWarning className="h-16 w-16 text-destructive" />
          <h2 className="font-headline text-2xl font-bold">একটি ত্রুটি ঘটেছে</h2>
          <p className="max-w-md text-muted-foreground">
            {result.message || "আপনার আবেদন জমা দেওয়ার সময় একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"}
          </p>
        </>
      )}
      <Button onClick={onReset} className="mt-6">
        <RefreshCcw className="mr-2 h-4 w-4" />
        নতুন আবেদন করুন
      </Button>
    </div>
  );
}
