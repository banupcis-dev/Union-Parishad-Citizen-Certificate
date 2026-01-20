
"use client";

import ApplicationForm from "@/components/application-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { z } from "zod";
import { CitizenInfoSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AddressInfo } from "@/lib/types";
import { saveApplication } from "@/lib/firebase/services";

type ApplicationFormValues = z.infer<typeof CitizenInfoSchema>;

export default function CitizenInfoPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  const handleSubmit = async (data: ApplicationFormValues) => {
    setIsSubmitting(true);
    
    try {
      const validatedData = CitizenInfoSchema.parse(data);

      const savedData = await saveApplication({
        formData: validatedData,
        certificate_type: "নাগরিক সনদ",
        applicant_name_bn: validatedData.name_bn,
      });

      const id = savedData.id;
      const dataWithId = { ...validatedData, application_id: id };

      sessionStorage.setItem('citizenInfoData', JSON.stringify(dataWithId));

      if (unionInfo) {
        localStorage.setItem('selectedUnion', JSON.stringify(unionInfo));
      }

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${id}`,
      });

      router.push(`/citizen-info/application-preview`);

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
            নাগরিক সনদের জন্য আবেদন করুন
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
          <ApplicationForm onSubmit={handleSubmit} onAddressChange={setUnionInfo} />
        </div>
      </div>
    </main>
  );
}
