
"use client";

import { useEffect, useState } from 'react';
import { notFound } from 'next/navigation';
import { CitizenCertificate } from '@/components/citizen-certificate';
import type { ApplicationData } from '@/lib/types';
import { findApplicationById } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Printer, Loader2 } from 'lucide-react';
import { ApplicationDetails } from '@/components/application-details';
import Link from 'next/link';

export default function ApplicationViewerPage({ params }: { params: { id: string } }) {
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
            <p className="mt-4 text-lg">আবেদনপত্র লোড হচ্ছে...</p>
        </div>
    );
  }

  if (!application) {
    return notFound();
  }

  return (
    <div className="bg-gray-200 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
             <div className="flex justify-between mb-4 no-print">
                <Button asChild variant="outline">
                    <Link href="/">মূল পাতায় ফিরুন</Link>
                </Button>
                <Button onClick={handlePrint}>
                    <Printer className="mr-2 h-4 w-4" />
                    প্রিন্ট করুন
                </Button>
            </div>
            <div className="space-y-8" id="printable-area">
                 <ApplicationDetails applicationData={application} />
                 <div className="bg-white p-2" id="certificate-wrapper">
                    <CitizenCertificate applicationData={application} />
                 </div>
            </div>
        </div>
    </div>
  );
}
