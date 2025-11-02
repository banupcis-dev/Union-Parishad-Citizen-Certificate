
"use client";

import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import { WarishCertificate } from '@/components/warish-certificate';
import type { ApplicationData } from '@/lib/types';
import { findApplicationById } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Printer, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';


export default function CertificatePage({ params }: { params: { id: string } }) {
  const [application, setApplication] = useState<ApplicationData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      const result = await findApplicationById(params.id);
      if (result.notFound || !result.application) {
        notFound();
      } else {
        setApplication(result.application);
      }
      setLoading(false);
    };

    fetchApplication();
  }, [params.id]);
  
  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-200">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="mt-4 text-lg">সার্টিফিকেট লোড হচ্ছে...</p>
        </div>
    );
  }

  if (!application) {
    return notFound();
  }
  
  if (application.status !== 'Approved') {
     return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 p-4">
            <Alert variant="destructive" className="max-w-lg">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>অনুমোদিত নয়</AlertTitle>
                <AlertDescription>
                    এই আবেদনটি এখনো অনুমোদিত হয়নি। অনুমোদনের পর সনদপত্র দেখা যাবে।
                </AlertDescription>
            </Alert>
        </div>
     )
  }

  return (
    <div className="bg-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-end mb-4 no-print">
                <Button onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    প্রিন্ট করুন
                </Button>
            </div>
            <div className="bg-white p-2" id="printable-area">
                 <WarishCertificate applicationData={application} />
            </div>
        </div>
    </div>
  );
}
