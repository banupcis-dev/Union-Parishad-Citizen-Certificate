
"use client";

import AnnualIncomeCertificateForm from "@/components/annual-income-certificate-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { z } from "zod";
import { AnnualIncomeCertificateSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { AddressInfo } from "@/lib/types";
import { saveApplication } from "@/lib/firebase/services";

type ApplicationFormValues = z.infer<typeof AnnualIncomeCertificateSchema>;

export default function AnnualIncomeCertificatePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  const handleSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    try {
      const validatedData = AnnualIncomeCertificateSchema.parse(data);
      
      const savedData = await saveApplication({
        formData: validatedData,
        certificate_type: "বার্ষিক আয়ের সনদ",
        applicant_name_bn: validatedData.name_bn,
      });

      const id = savedData.id;
      const dataWithId = { ...validatedData, application_id: id };

      sessionStorage.setItem('annualIncomeCertificateData', JSON.stringify(dataWithId));

      if (unionInfo) {
        localStorage.setItem('selectedUnion', JSON.stringify(unionInfo));
      }

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${id}`,
      });

      router.push(`/annual-income-certificate/application-preview`);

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
            বার্ষিক আয়ের সনদের জন্য আবেদন করুন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <AnnualIncomeCertificateForm onSubmit={handleSubmit} onAddressChange={setUnionInfo} />
        </div>
      </div>
    </main>
  );
}
