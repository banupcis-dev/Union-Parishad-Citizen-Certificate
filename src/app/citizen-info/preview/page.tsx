
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";
import CitizenInfoCertificate from "@/components/citizen-info-certificate";
import { CitizenInfoSchema } from "@/lib/schema";

function CertificateContent() {
  const searchParams = useSearchParams();
  const dataString = searchParams.get("data");

  if (!dataString) {
    return (
      <div className="text-center text-red-500">
        আবেদনপত্র পাওয়া যায়নি।
      </div>
    );
  }

  try {
    const data = JSON.parse(dataString);
    const validatedData = CitizenInfoSchema.parse(data);

    return (
      <div id="printable-area">
        <CitizenInfoCertificate data={validatedData} />
      </div>
    );
  } catch (error) {
    console.error("Error parsing data:", error);
    return (
      <div className="text-center text-red-500">
        তথ্য প্রক্রিয়াকরণে একটি সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।
      </div>
    );
  }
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
