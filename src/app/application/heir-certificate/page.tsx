
"use client";

import HeirCertificateForm from "@/components/heir-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { HeirCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AddressInfo } from "@/lib/types";

type ApplicationFormValues = z.infer<typeof HeirCertificateSchema>;

export default function HeirCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  const handleSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const unionPrefix = unionInfo?.union.substring(0, 2).toUpperCase() || 'XX';
      const randomNumber = Math.floor(100000 + Math.random() * 900000).toString();
      const application_id = `${unionPrefix}${randomNumber}`;

      const dataWithId = { ...data, application_id };

      console.log("Form Data:", dataWithId);

      // Save data to sessionStorage
      sessionStorage.setItem('heirCertificateData', JSON.stringify(dataWithId));

      // Save union info to localStorage for dashboard
      if (unionInfo) {
        localStorage.setItem('selectedUnion', JSON.stringify(unionInfo));
      }

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: "আপনাকে আবেদনপত্রের প্রিভিউ পেজে নিয়ে যাওয়া হচ্ছে...",
      });

      router.push(`/application/heir-certificate/application-preview`);

    } catch (error) {
      console.error("Submission error:", error);
      toast({
        variant: "destructive",
        title: "একটি সমস্যা হয়েছে",
        description: "ফরম জমা দেওয়া সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold text-primary">
            ওয়ারিশ সনদের জন্য আবেদন করুন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
           <p className="mt-4 text-sm text-primary">
            সার্টিফিকেটের জন্য বর্ডারের নমুনা দেখতে{' '}
            <Link href="/border-styles" className="font-bold underline hover:text-primary/80">
              এখানে ক্লিক করুন
            </Link>
            ।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <HeirCertificateForm onSubmit={handleSubmit} onAddressChange={setUnionInfo} />
        </div>
      </div>
    </main>
  );
}
