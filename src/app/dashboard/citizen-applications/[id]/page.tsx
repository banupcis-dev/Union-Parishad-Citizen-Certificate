
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getApplicationById, updateApplicationStatus } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import CitizenInfoApplicationPreview from "@/components/citizen-info-application-preview";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TriangleAlert, CheckCircle, XCircle, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CitizenApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params.id as string;

  const [application, setApplication] = useState<ApplicationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const fetchApplication = async () => {
        setLoading(true);
        try {
          const appData = await getApplicationById(id);
          if (appData) {
            // @ts-ignore
            setApplication(appData);
          } else {
            setError("আবেদনপত্রটি খুঁজে পাওয়া যায়নি।");
          }
        } catch (err) {
          setError("তথ্য আনতে সমস্যা হয়েছে।");
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchApplication();
    }
  }, [id]);

  const handleStatusUpdate = async (status: "Approved" | "Rejected") => {
    try {
      await updateApplicationStatus(id, status);
      setApplication(prev => prev ? { ...prev, status: status } : null);
      toast({
        title: "অবস্থা হালনাগাদ হয়েছে",
        description: `আবেদনপত্রটি সফলভাবে ${status === 'Approved' ? 'অনুমোদিত' : 'প্রত্যাখ্যাত'} হয়েছে।`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "একটি সমস্যা হয়েছে",
        description: "অবস্থা হালনাগাদ করা সম্ভব হয়নি।",
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "Approved":
        return "default";
      case "Pending":
        return "secondary";
      case "Rejected":
        return "destructive";
      default:
        return "outline";
    }
  };


  const renderContent = () => {
    if (loading) {
      return (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-60 w-full" />
        </div>
      );
    }

    if (error) {
      return (
        <Alert variant="destructive">
          <TriangleAlert className="h-4 w-4" />
          <AlertTitle>একটি সমস্যা হয়েছে!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      );
    }

    if (application) {
      return (
        <Card>
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle>আবেদনপত্র বিস্তারিত</CardTitle>
                    <CardDescription>আবেদন আইডি: {application.id}</CardDescription>
                </div>
                <Badge variant={getStatusVariant(application.status)}>{application.status}</Badge>
            </div>
          </CardHeader>
          <CardContent>
             <div className="rounded-xl border bg-card p-4 shadow-sm print-card" id="printable-area">
                <CitizenInfoApplicationPreview data={application.formData} />
             </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-4 no-print">
            <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" /> প্রিন্ট করুন
            </Button>
            <Button onClick={() => handleStatusUpdate("Approved")} disabled={application.status === 'Approved'}>
                <CheckCircle className="mr-2 h-4 w-4" /> অনুমোদন করুন
            </Button>
             <Button variant="destructive" onClick={() => handleStatusUpdate("Rejected")} disabled={application.status === 'Rejected'}>
                <XCircle className="mr-2 h-4 w-4" /> প্রত্যাখ্যান করুন
            </Button>
          </CardFooter>
        </Card>
      );
    }

    return null;
  };

  return (
    <main className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
            <div className="no-print mb-8">
                 <Button variant="outline" onClick={() => router.back()}>
                    ফিরে যান
                </Button>
            </div>
           {renderContent()}
        </div>
    </main>
  );
}
