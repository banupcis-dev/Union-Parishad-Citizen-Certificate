
"use client";

import SingleMarriedCertificateForm from "@/components/single-married-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { z } from "zod";
import { SingleMarriedCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { saveApplication } from "@/lib/firebase/services";

type FormValues = z.infer<typeof SingleMarriedCertificateSchema>;

export default function SingleMarriedCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    try {
      const validatedData = SingleMarriedCertificateSchema.parse(data);

      const savedData = await saveApplication({
        formData: validatedData,
        certificate_type: "একমাত্র বিবাহিত সনদ",
        applicant_name_bn: validatedData.name_bn,
      });
      
      const id = savedData.id;
      const dataWithId = { ...validatedData, application_id: id };

      sessionStorage.setItem('singleMarriedCertificateData', JSON.stringify(dataWithId));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${id}`,
      });

      router.push(`/single-married-certificate/application-preview`);

    } catch (error: any) {
      console.error("Submission error:", error);
      if (error instanceof z.ZodError) {
        toast({
          variant: "destructive",
          title: "ফরমের তথ্য সঠিক নয়",
          description: "অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।",
        });
      } else {
        throw error;
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold text-primary">
            একমাত্র বিবাহিত সনদের জন্য আবেদন করুন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <SingleMarriedCertificateForm onSubmit={handleSubmit} />
        </div>
      </div>
    </main>
  );
}
