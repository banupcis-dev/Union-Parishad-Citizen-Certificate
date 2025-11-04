
"use client";

import CitizenInfoForm from "@/components/citizen-info-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { z } from "zod";
import { CitizenInfoSchema } from "@/lib/schema";

type CitizenInfoFormValues = z.infer<typeof CitizenInfoSchema>;

export default function CitizenInfoPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (data: CitizenInfoFormValues) => {
    setIsSubmitting(true);
    console.log(data);
    
    try {
      const queryString = new URLSearchParams({
        data: JSON.stringify(data),
      }).toString();

      router.push(`/citizen-info/preview?${queryString}`);

      toast({
        title: "ফরম সফলভাবে প্রস্তুত",
        description: "আপনার নাগরিক তথ্য প্রিভিউর জন্য প্রস্তুত।",
      });
    } catch (error) {
      console.error("Failed to process form:", error);
      toast({
        variant: "destructive",
        title: "ত্রুটি হয়েছে",
        description: "ফরম প্রক্রিয়াকরণে একটি সমস্যা হয়েছে।",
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
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <CitizenInfoForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        </div>
      </div>
    </main>
  );
}
