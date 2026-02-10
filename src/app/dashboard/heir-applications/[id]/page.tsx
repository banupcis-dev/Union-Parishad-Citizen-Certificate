
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getApplicationById, updateApplicationStatus, isFeePaidForApplication } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import HeirCertificateApplicationPreview from "@/components/heir-certificate-application-preview";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TriangleAlert, CheckCircle, XCircle, Printer, ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import PaymentDetailsDialog from "@/components/payment-details-dialog";
import { errorEmitter } from "@/lib/firebase/error-emitter";

export default function HeirApplicationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const id = params.id as string;

  const [application, setApplication] = useState<ApplicationData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFeePaid, setIsFeePaid] = useState(false);
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);

  useEffect(() => {
    if (id) {
      const fetchApplication = async () => {
        setLoading(true);
        setError(null);
        try {
          const appData = await getApplicationById(id);
          if (appData) {
            setApplication(appData);
            const feePaid = await isFeePaidForApplication(id);
            setIsFeePaid(feePaid);
          } else {
            setError("আবেদনপত্রটি খুঁজে পাওয়া যায়নি।");
          }
        } catch (err: any) {
          console.error(err);
           if (err.name !== 'FirestorePermissionError') {
             setError("তথ্য আনতে সমস্যা হয়েছে।");
           }
        } finally {
          setLoading(false);
        }
      };
      
      fetchApplication();

      const handleUpdate = () => fetchApplication();
      errorEmitter.on('application-updated', handleUpdate);

      return () => {
        errorEmitter.off('application-updated', handleUpdate);
      };
    }
  }, [id]);

  const handleStatusUpdate = async (status: "Approved" | "Rejected") => {
    try {
        await updateApplicationStatus(id, status);
        toast({
        title: "অবস্থা হালনাগাদ হয়েছে",
        description: `আবেদনপত্রটি সফলভাবে ${status === 'Approved' ? 'অনুমোদিত' : 'প্রত্যাখ্যাত'} হয়েছে।`,
        });
    } catch(err) {
        console.error("Status update failed", err);
        toast({
            variant: "destructive",
            title: "একটি সমস্যা হয়েছে",
            description: "স্থিতি হালনাগাদ করা সম্ভব হয়নি।",
        });
    }
  };

  const handleFeePayment = () => {
    setIsFeePaid(true);
    toast({
        title: "ফি প্রদান সফল হয়েছে",
        description: "আপনি এখন আবেদনপত্রটি অনুমোদন করতে পারেন।",
    });
  }

  const handlePrintCertificate = () => {
    if (application?.formData) {
       const dataToStore = {
        ...application.formData,
        application_id: application.id,
      };
      sessionStorage.setItem('heirCertificateData', JSON.stringify(dataToStore));
      router.push('/heir-certificate/preview');
    }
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

  const getBanglaStatus = (status: string) => {
    switch (status) {
      case "Approved":
        return "অনুমোদিত";
      case "Pending":
        return "অমীমাংসিত";
      case "Rejected":
        return "বাতিল";
      default:
        return status;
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

    if (application && application.formData) {
      return (
        <>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-primary">আবেদনপত্র বিস্তারিত</h1>
                    <p className="text-sm text-muted-foreground">আবেদন আইডি: {application.id}</p>
                </div>
                <Badge variant={getStatusVariant(application.status)}>{getBanglaStatus(application.status)}</Badge>
            </div>
            
            <div className="rounded-xl border bg-card p-4 shadow-sm print-card" id="printable-area">
                <HeirCertificateApplicationPreview data={application.formData} />
            </div>

            <div className="mt-8 flex justify-end gap-4 no-print">
                <Button variant="outline" onClick={handlePrintCertificate} disabled={application.status !== 'Approved'}>
                    <Printer className="mr-2 h-4 w-4" /> সনদপত্র প্রিন্ট করুন
                </Button>
                
                <PaymentDetailsDialog
                    applicationData={application}
                    onFeePaid={handleFeePayment}
                    isOpen={isPaymentDialogOpen}
                    setIsOpen={setIsPaymentDialogOpen}
                >
                     <Button onClick={() => setIsPaymentDialogOpen(true)} disabled={isFeePaid}>
                        <FileText className="mr-2 h-4 w-4" /> ফি প্রদান করুন
                    </Button>
                </PaymentDetailsDialog>

                <Button onClick={() => handleStatusUpdate("Approved")} disabled={!isFeePaid || application.status === 'Approved'}>
                    <CheckCircle className="mr-2 h-4 w-4" /> অনুমোদন করুন
                </Button>
                <Button variant="destructive" onClick={() => handleStatusUpdate("Rejected")} disabled={application.status === 'Rejected'}>
                    <XCircle className="mr-2 h-4 w-4" /> প্রত্যাখ্যান করুন
                </Button>
            </div>
        </>
      );
    }

    return <p>কোনো ডেটা পাওয়া যায়নি।</p>;
  };

  return (
    <div className="mx-auto max-w-5xl">
        <div className="no-print mb-8">
             <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" /> ফিরে যান
            </Button>
        </div>
       {renderContent()}
    </div>
  );
}
