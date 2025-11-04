
"use client";

import CharacterCertificateForm from "@/components/character-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { CharacterCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import Link from "next/link";

type CharacterCertificateFormValues = z.infer<typeof CharacterCertificateSchema>;

export default function CharacterCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: CharacterCertificateFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log("Form Data:", data);

      // Save data to sessionStorage
      sessionStorage.setItem('characterCertificateData', JSON.stringify(data));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: "আপনাকে আবেদনপত্রের প্রিভিউ পেজে নিয়ে যাওয়া হচ্ছে...",
      });

      // Redirect to a preview page if it exists, e.g., /character-certificate/preview
      // For now, redirecting to home as an example.
      // router.push(`/character-certificate/preview`);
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
            নাগরিকত্বের সনদপত্রের জন্য আবেদন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <CharacterCertificateForm onSubmit={handleSubmit} />
        </div>
      </div>
    </main>
  );
}
