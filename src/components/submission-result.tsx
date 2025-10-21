"use client";

import { CircleCheck, FileWarning, RefreshCcw } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

type FormState = {
  isDuplicate?: boolean;
  duplicateDetails?: string;
  message?: string;
  success: boolean;
} | null;

interface SubmissionResultProps {
  result: FormState;
  onReset: () => void;
}

export default function SubmissionResult({ result, onReset }: SubmissionResultProps) {
  if (!result) return null;

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 text-center">
      {result.success ? (
        <>
          <CircleCheck className="h-16 w-16 text-green-500" />
          <h2 className="font-headline text-2xl font-bold">আবেদন সফলভাবে জমা হয়েছে!</h2>
          <p className="max-w-md text-muted-foreground">
            আপনার নাগরিক সনদপত্রের আবেদন সফলভাবে জমা দেওয়া হয়েছে। পরবর্তী তথ্যের জন্য আপনার সাথে যোগাযোগ করা হবে।
          </p>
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
