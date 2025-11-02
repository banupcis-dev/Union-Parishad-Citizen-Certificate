
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, FileText, FileCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ApplicationData, Status } from "@/lib/types";

interface ApplicationDashboardProps {
  applications: ApplicationData[];
  onStatusChange: (id: string, status: Status) => void;
  onViewCertificate: (id: string) => void;
  onGenerateCertificate: (id: string) => void;
}

const statusVariant: Record<Status, "default" | "secondary" | "destructive" | "outline"> = {
  Approved: "default",
  Pending: "secondary",
  Rejected: "destructive",
};

const statusTranslation: Record<Status, string> = {
    Approved: "অনুমোদিত",
    Pending: "বিবেচনাধীন",
    Rejected: "প্রত্যাখ্যাত",
};

export function ApplicationDashboard({ applications, onStatusChange, onViewCertificate, onGenerateCertificate }: ApplicationDashboardProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>আবেদন আইডি</TableHead>
            <TableHead>আবেদনকারীর নাম</TableHead>
            <TableHead>আবেদনের ধরণ</TableHead>
            <TableHead>জমার তারিখ</TableHead>
            <TableHead>স্ট্যাটাস</TableHead>
            <TableHead className="text-right">কার্যকলাপ</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => (
            <TableRow key={app.id}>
              <TableCell className="font-mono">{app.id}</TableCell>
              <TableCell>{app.name_bn}</TableCell>
              <TableCell>{app.certificate_type || 'N/A'}</TableCell>
              <TableCell>{new Date(app.submissionDate).toLocaleDateString("bn-BD")}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[app.status]}>{statusTranslation[app.status]}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0">
                      <span className="sr-only">মেনু খুলুন</span>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => onViewCertificate(app.id)}>
                      <FileText className="mr-2 h-4 w-4" />
                      আবেদনপত্র দেখুন
                    </DropdownMenuItem>
                    
                     {app.status === 'Approved' && (
                       <DropdownMenuItem onClick={() => onGenerateCertificate(app.id)}>
                         <FileCheck className="mr-2 h-4 w-4" />
                         সনদ তৈরি করুন
                       </DropdownMenuItem>
                     )}

                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Approved")}>
                      অনুমোদিত করুন
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Pending")}>
                      বিবেচনাধীন রাখুন
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Rejected")}>
                      প্রত্যাখ্যান করুন
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
