
"use client";

import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { getRecentApplications } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import { errorEmitter } from "@/lib/firebase/error-emitter";

export default function RecentApplications() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const apps = await getRecentApplications();
        setApplications(apps);
      } catch (error) {
        console.error("Error fetching applications: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();

    const handleUpdate = () => fetchApplications();
    errorEmitter.on('application-updated', handleUpdate);

    return () => {
      errorEmitter.off('application-updated', handleUpdate);
    };

  }, []);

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

  if (loading) {
    return <p>লোড হচ্ছে...</p>;
  }

  return (
    <div className="w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>আবেদন আইডি</TableHead>
            <TableHead>আবেদনকারীর নাম</TableHead>
            <TableHead>সনদের ধরন</TableHead>
            <TableHead>জমাদানের তারিখ</TableHead>
            <TableHead className="text-right">অবস্থা</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => (
            <TableRow key={app.id}>
              <TableCell className="font-medium">{app.id.substring(0, 8)}...</TableCell>
              <TableCell>{app.applicant_name_bn}</TableCell>
              <TableCell>{app.certificate_type}</TableCell>
              <TableCell>{app.submissionDate}</TableCell>
              <TableCell className="text-right">
                <Badge variant={getStatusVariant(app.status)}>{getBanglaStatus(app.status)}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
