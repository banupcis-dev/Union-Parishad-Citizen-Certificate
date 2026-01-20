
"use client";

import CharacterCertificateForm from "@/components/character-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { z } from "zod";
import { CharacterCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { saveApplication } from "@/lib/firebase/services";

type CharacterCertificateFormValues = z.infer<typeof CharacterCertificateSchema>;

export default function CharacterCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: CharacterCertificateFormValues) => {
    setIsSubmitting(true);
    
    try {
      const validatedData = CharacterCertificateSchema.parse(data);
      
      const savedData = await saveApplication({
        formData: validatedData,
        certificate_type: "চারিত্রিক সনদ",
        applicant_name_bn: validatedData.name_bn,
      });

      const id = savedData.id;
      const dataWithId = { ...validatedData, application_id: id };

      sessionStorage.setItem('characterCertificateData', JSON.stringify(dataWithId));

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${id}`,
      });

      router.push(`/character-certificate/application-preview`); 

    } catch (error: any) {
        console.error("Submission error:", error);
        if (error instanceof z.ZodError) {
          toast({
            variant: "destructive",
            title: "ফরমের তথ্য সঠিক নয়",
            description: "অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।",
          });
        } else {
          toast({
            variant: "destructive",
            title: "একটি সমস্যা হয়েছে",
            description: "ফরম জমা দেওয়া সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
          });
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
            চারিত্রিক সনদের জন্য আবেদন করুন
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
