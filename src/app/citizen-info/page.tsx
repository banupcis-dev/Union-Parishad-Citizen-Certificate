
"use client";

import CitizenInfoForm from "@/components/citizen-info-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function CitizenInfoPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    console.log(data);
    // Here you would typically send the data to a server
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "ফরম জমা দেওয়া হয়েছে",
      description: "আপনার নাগরিক তথ্য সফলভাবে জমা হয়েছে।",
    });
    setIsSubmitting(false);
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
