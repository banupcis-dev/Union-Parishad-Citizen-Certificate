
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query, limit } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { firebaseApp } from "@/lib/firebase/config";
import type { ApplicationData } from "@/lib/types";

const db = getFirestore(firebaseApp);

export default function RecentApplications() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, "applications"), orderBy("submissionDate", "desc"), limit(10));
        const querySnapshot = await getDocs(q);
        const apps = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            applicant_name_bn: data.applicant_name_bn,
            certificate_type: data.certificate_type,
            submissionDate: data.submissionDate?.toDate().toLocaleDateString('bn-BD') || 'N/A',
            status: data.status,
          } as ApplicationData;
        });
        setApplications(apps);
      } catch (error) {
        console.error("Error fetching applications: ", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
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
