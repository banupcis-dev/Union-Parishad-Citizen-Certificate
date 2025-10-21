"use client";

import { useState, useEffect } from "react";
import { ApplicationDashboard } from "@/components/admin/application-dashboard";
import type { ApplicationData, Status } from "@/lib/types";
import { getAllSubmittedApplications, updateApplicationStatus } from "@/app/actions";

export default function AdminDashboardPage() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);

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
    window.open(`/certificate/${id}`, '_blank');
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">অ্যাডমিন ড্যাশবোর্ড</h1>
      <ApplicationDashboard 
        applications={applications} 
        onStatusChange={handleStatusChange}
        onViewCertificate={handleViewCertificate}
      />
    </div>
  );
}
