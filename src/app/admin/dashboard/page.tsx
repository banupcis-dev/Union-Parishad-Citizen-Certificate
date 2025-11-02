
"use client";

import { useState, useEffect } from "react";
import { ApplicationDashboard } from "@/components/admin/application-dashboard";
import type { ApplicationData, Status } from "@/lib/types";
import { getAllSubmittedApplications, updateApplicationStatus, findApplicationById } from "@/app/actions";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import FeeCollectionForm from "@/components/admin/fee-collection-form";

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);
  const [selectedApplication, setSelectedApplication] = useState<ApplicationData | null>(null);
  const [isFeeModalOpen, setIsFeeModalOpen] = useState(false);

  useEffect(() => {
    async function fetchApplications() {
      const apps = await getAllSubmittedApplications();
      setApplications(apps);
    }
    fetchApplications();
  }, []);

  const handleStatusChange = async (id: string, status: Status) => {
    await updateApplicationStatus(id, status);
    setApplications(prevApps => 
      prevApps.map(app => app.id === id ? { ...app, status } : app)
    );
  };

  const handleViewCertificate = (id: string) => {
     const app = applications.find(app => app.id === id);
     if (app?.certificate_type === 'warish' || app?.certificate_type === 'inheritance') {
        window.open(`/certificate/${id}`, '_blank');
     } else if (app?.certificate_type === 'nationality') {
        window.open(`/nationality-certificate/${id}`, '_blank');
     } else {
        window.open(`/application/${id}`, '_blank');
     }
  };

  const handleGenerateCertificate = async (id: string) => {
    const result = await findApplicationById(id);
    if (!result.notFound && result.application) {
      setSelectedApplication(result.application);
      setIsFeeModalOpen(true);
    }
  };
  
  const handleFeeFormSubmit = () => {
    setIsFeeModalOpen(false);
    // Optionally refresh data or update UI
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">অ্যাডমিন ড্যাশবোর্ড</h1>
      <ApplicationDashboard 
        applications={applications} 
        onStatusChange={handleStatusChange}
        onViewCertificate={handleViewCertificate}
        onGenerateCertificate={handleGenerateCertificate}
      />
      
      <Dialog open={isFeeModalOpen} onOpenChange={setIsFeeModalOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">ফি আদায় ফরম</DialogTitle>
          </DialogHeader>
          {selectedApplication && (
            <FeeCollectionForm 
              application={selectedApplication} 
              onSubmit={handleFeeFormSubmit} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
