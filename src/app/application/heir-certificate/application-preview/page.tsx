
"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Printer, TriangleAlert } from "lucide-react";
import { HeirCertificateSchema } from "@/lib/schema";
import { Skeleton } from "@/components/ui/skeleton";
import type { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import HeirCertificateApplicationPreview from "@/components/heir-certificate-application-preview";

type HeirInfo = z.infer<typeof HeirCertificateSchema>;

export default function ApplicationPreviewPage() {
  const [data, setData] = useState<HeirInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const dataString = sessionStorage.getItem("heirCertificateData");
      if (!dataString) {
        throw new Error("আবেদনপত্র পাওয়া যায়নি। অনুগ্রহ করে ফরমটি আবার পূরণ করুন।");
      }
      const parsedData = JSON.parse(dataString);
      const validatedData = HeirCertificateSchema.parse(parsedData);
      setData(validatedData);
    } catch (e: any) {
      console.error("Error parsing data from sessionStorage:", e);
      if (e instanceof z.ZodError) {
        console.error(e.errors);
        setError("তথ্যের বিন্যাস সঠিক নয়। অনুগ্রহ করে ফরমটি আবার পূরণ করুন।");
      } else {
        setError(e.message || "তথ্য প্রক্রিয়াকরণে একটি সমস্যা হয়েছে।");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-20 w-full" />
          <div className="flex justify-between">
            <Skeleton className="h-40 w-1/2" />
            <Skeleton className="h-40 w-32" />
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <TriangleAlert className="h-4 w-4" />
          <AlertTitle>একটি সমস্যা হয়েছে!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }

    if (data) {
      return (
        <div id="printable-area">
          <HeirCertificateApplicationPreview data={data} />
        </div>
      );
    }

    return null;
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between no-print">
          <div className='flex flex-col'>
            <h1 className="font-headline text-3xl font-bold text-primary">
              আবেদনপত্র প্রিভিউ
            </h1>
            {data?.application_id && <p className="text-sm text-muted-foreground">আবেদন আইডি: <span className="font-bold text-primary">{data.application_id}</span></p>}
          </div>
          <Button onClick={handlePrint} disabled={!data || isLoading}>
            <Printer className="mr-2 h-4 w-4" />
            আবেদনপত্র প্রিন্ট করুন
          </Button>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8 print-card">
          {renderContent()}
        </div>
      </div>
    </main>
  );
}
