"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { getAllSubmittedApplications } from "@/app/actions";
import type { ApplicationData } from "@/lib/types";
import { Eye } from "lucide-react";

export default function AllApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);

  useEffect(() => {
    async function fetchApplications() {
      const apps = await getAllSubmittedApplications();
      setApplications(apps);
    }
    fetchApplications();
  }, []);

  return (
    <div className="container mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-center font-headline text-2xl md:text-3xl">
            সকল আবেদন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>আবেদনকারীর নাম</TableHead>
                  <TableHead>পিতার নাম</TableHead>
                  <TableHead>গ্রাম</TableHead>
                  <TableHead className="text-right">কার্যকলাপ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell>{app.name_bn}</TableCell>
                    <TableCell>{app.father_name_bn}</TableCell>
                    <TableCell>{app.permanent_address.village}</TableCell>
                    <TableCell className="text-right">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/application/${app.id}`}>
                          <Eye className="mr-2 h-4 w-4" />
                          আবেদন দেখুন
                        </Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
           <div className="text-center mt-6">
                <Button asChild variant="outline">
                    <Link href="/">মূল পাতায় ফিরুন</Link>
                </Button>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
