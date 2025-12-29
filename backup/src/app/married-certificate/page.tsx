
"use client";

import MarriedCertificateForm from "@/components/married-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { MarriedCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";

type ApplicationFormValues = z.infer<typeof MarriedCertificateSchema>;

export default function MarriedCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const randomNumber = Math.floor(100000 + Math.random() * 900000).toString();
      const application_id = randomNumber;

      const dataWithId = { ...data, application_id };

      console.log("Form Data:", dataWithId);

      sessionStorage.setItem('marriedCertificateData', JSON.stringify(dataWithId));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${application_id}`,
      });

      router.push(`/married-certificate/application-preview`);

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
            বিবাহিত সনদের জন্য আবেদন করুন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <MarriedCertificateForm onSubmit={handleSubmit} />
        </div>
      </div>
    </main>
  );
}
