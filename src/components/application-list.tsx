
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where, Timestamp } from "firebase/firestore";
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
import { Button } from "./ui/button";
import { Eye } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "./ui/card";

const db = getFirestore(firebaseApp);

interface ApplicationListProps {
  certificateType: string;
  searchTerm?: string;
}

export default function ApplicationList({ certificateType, searchTerm }: ApplicationListProps) {
  const [applications, setApplications] = useState<ApplicationData[]>([]);
  const [filteredApplications, setFilteredApplications] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const q = query(
          collection(db, "applications"),
          where("certificate_type", "==", certificateType)
        );
        const querySnapshot = await getDocs(q);
        let apps = querySnapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            submissionDate: (data.submissionDate as Timestamp)?.toDate() || new Date(),
          } as unknown as ApplicationData;
        });

        // Sort applications by submissionDate in descending order
        apps.sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

        const formattedApps = apps.map(app => ({
            ...app,
            submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
        }));

        setApplications(formattedApps);
        setFilteredApplications(formattedApps);
      } catch (error) {
        console.error("Error fetching applications: ", error);
      } finally {
        setLoading(false);
      }
    };

    if (certificateType) {
      fetchApplications();
    }
  }, [certificateType]);

  useEffect(() => {
    if (searchTerm) {
      const lowercasedFilter = searchTerm.toLowerCase();
      const filteredData = applications.filter(item =>
        item.applicant_name_bn.toLowerCase().includes(lowercasedFilter) ||
        item.id.toLowerCase().includes(lowercasedFilter)
      );
      setFilteredApplications(filteredData);
    } else {
      setFilteredApplications(applications);
    }
  }, [searchTerm, applications]);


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

  if (loading) {
    return <p>আবেদনপত্র লোড হচ্ছে...</p>;
  }

  if (filteredApplications.length === 0) {
    return <p>এই অনুসন্ধানের জন্য কোনো আবেদন পাওয়া যায়নি।</p>;
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>আবেদন আইডি</TableHead>
                <TableHead>আবেদনকারীর নাম</TableHead>
                <TableHead>জমাদানের তারিখ</TableHead>
                <TableHead>অবস্থা</TableHead>
                <TableHead className="text-right">বিস্তারিত</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredApplications.map((app) => (
                <TableRow key={app.id}>
                  <TableCell className="font-medium">{app.id}</TableCell>
                  <TableCell>{app.applicant_name_bn}</TableCell>
                  <TableCell>{app.submissionDate}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(app.status)}>{app.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="icon">
                      <Link href={`/dashboard/citizen-applications/${app.id}`}>
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
