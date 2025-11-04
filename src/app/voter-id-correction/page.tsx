
"use client";

import VoterIdCorrectionForm from "@/components/voter-id-correction-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { VoterIdCorrectionSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import Link from "next/link";

type VoterIdCorrectionFormValues = z.infer<typeof VoterIdCorrectionSchema>;

export default function VoterIdCorrectionPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: VoterIdCorrectionFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Form Data:", data);

      // Save data to sessionStorage
      sessionStorage.setItem('voterIdCorrectionData', JSON.stringify(data));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: "আপনার আবেদনটি পর্যালোচনার জন্য পাঠানো হয়েছে।",
      });

      router.push(`/`); 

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
            ভোটার আইডি কার্ড সংশোধন
          </h1>
          <p className="mt-2 text-muted-foreground">
            আপনার ভোটার আইডি কার্ডের তথ্য সংশোধনের জন্য আবেদন করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <VoterIdCorrectionForm onSubmit={handleSubmit} />
        </div>
      </div>
    </main>
  );
}
