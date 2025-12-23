
"use client";

import TradeLicenseForm from "@/components/trade-license-form";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import type { z } from "zod";
import { TradeLicenseSchema } from "@/lib/schema";
import { useRouter } from "next/navigation";
import { AddressInfo } from "@/lib/types";

type TradeLicenseFormValues = z.infer<typeof TradeLicenseSchema>;

export default function TradeLicensePage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

  const handleSubmit = async (data: TradeLicenseFormValues) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const unionPrefix = unionInfo?.union_bn?.substring(0, 2) || 'TL';
      const randomNumber = Math.floor(100000 + Math.random() * 900000).toString();
      const application_id = `${unionPrefix}${randomNumber}`;

      const dataWithId = { ...data, application_id };

      console.log("Form Data:", dataWithId);

      // Save data to sessionStorage
      sessionStorage.setItem('tradeLicenseData', JSON.stringify(dataWithId));

      // Save union info to localStorage for dashboard
      if (unionInfo) {
        localStorage.setItem('selectedUnion', JSON.stringify(unionInfo));
      }

      toast({
        title: "ফরম সফলভাবে জমা হয়েছে",
        description: `আপনার আবেদন আইডি: ${application_id}। ৭ কর্মদিবসের মধ্যে ইউনিয়ন পরিষদে যোগাযোগ করুন।`,
      });

      // Redirect to a preview page if it exists, e.g., /trade-license/preview
      // For now, redirecting to home as an example.
      // router.push(`/trade-license/preview`);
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
            ট্রেড লাইসেন্সের জন্য আবেদন করুন
          </h1>
          <p className="mt-2 text-muted-foreground">
            অনুগ্রহ করে নিচের ফরমটি পূরণ করুন।
          </p>
        </div>
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
          <TradeLicenseForm onSubmit={handleSubmit} onAddressChange={setUnionInfo} />
        </div>
      </div>
    </main>
  );
}
