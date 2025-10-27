"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import UnmarriedCertificateForm from "@/components/unmarried-certificate-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { UnmarriedCertificateSchema } from "@/lib/schema";

export default function UnmarriedCertificatePage() {

  const handleFormSubmit = async (data: z.infer<typeof UnmarriedCertificateSchema>) => {
    // Placeholder for submission logic
    console.log("Form Submitted", data);
    alert("আপনার আবেদনটি জমা দেওয়া হয়েছে (এখনও কোনো সার্ভার সেটআপ করা হয়নি)।");
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl">
        <Card className="w-full shadow-2xl">
          <CardHeader>
            <CardTitle className="text-center font-headline text-2xl md:text-3xl">
              অবিবাহিত সনদের জন্য আবেদন করুন
            </CardTitle>
            <p className="text-center text-muted-foreground">
              Application for Unmarried Certificate
            </p>
          </CardHeader>
          <CardContent>
            <UnmarriedCertificateForm onSubmit={handleFormSubmit} />
             <div className="text-center mt-6">
                <Button asChild variant="outline">
                    <Link href="/">মূল পাতায় ফিরুন</Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
