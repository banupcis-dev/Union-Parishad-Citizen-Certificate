
"use client";

import CitizenInfoForm from "@/components/citizen-info-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { CitizenInfoSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import Link from "next/link";

type CitizenInfoFormValues = z.infer<typeof CitizenInfoSchema>;

export default function CitizenInfoPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: CitizenInfoFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const application_id = Math.floor(100000 + Math.random() * 900000).toString();
      const dataWithId = { ...data, application_id };

      console.log("Form Data:", dataWithId);

      // Save data to sessionStorage
      sessionStorage.setItem('citizenInfoData', JSON.stringify(dataWithId));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: "আপনাকে আবেদনপত্রের প্রিভিউ পেজে নিয়ে যাওয়া হচ্ছে...",
      });

      router.push(`/citizen-info/application-preview`);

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
            নাগরিক তথ্য ফরম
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
          <CitizenInfoForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        </div>
      </div>
    </main>
  );
}

    