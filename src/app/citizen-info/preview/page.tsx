
"use client";

import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Printer, TriangleAlert } from "lucide-react";
import CitizenInfoCertificate from "@/components/citizen-info-certificate";
import { CitizenInfoSchema } from "@/lib/schema";
import { Skeleton } from "@/components/ui/skeleton";
import type { z } from "zod";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


type CitizenInfo = z.infer<typeof CitizenInfoSchema>;

function CertificateContent() {
  const [data, setData] = useState<CitizenInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const dataString = sessionStorage.getItem("citizenInfoData");
      if (!dataString) {
        throw new Error("আবেদনপত্র পাওয়া যায়নি।");
      }
      const parsedData = JSON.parse(dataString);
      const validatedData = CitizenInfoSchema.parse(parsedData);
      setData(validatedData);
    } catch (e: any) {
      console.error("Error parsing data from sessionStorage:", e);
      if (e instanceof z.ZodError) {
        setError("তথ্যের বিন্যাস সঠিক নয়। অনুগ্রহ করে ফরমটি আবার পূরণ করুন।");
      } else {
        setError(e.message || "তথ্য প্রক্রিয়াকরণে একটি সমস্যা হয়েছে।");
      }
    }
  }, []);

  if (error) {
    return (
       <Alert variant="destructive">
          <TriangleAlert className="h-4 w-4" />
          <AlertTitle>একটি সমস্যা হয়েছে!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
    );
  }
  
  if (!data) {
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

  return (
    <div id="printable-area">
      <CitizenInfoCertificate data={data} />
    </div>
  );
}

export default function PreviewPage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="font-headline text-3xl font-bold text-primary">
            নাগরিক সনদ প্রিভিউ
          </h1>
          <Button onClick={handlePrint} className="no-print">
            <Printer className="mr-2 h-4 w-4" />
            প্রিন্ট করুন
          </Button>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <Suspense fallback={<div className="text-center">লোড হচ্ছে...</div>}>
            <CertificateContent />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
