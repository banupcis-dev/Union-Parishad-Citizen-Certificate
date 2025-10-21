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
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ApplicationData, Status } from "@/lib/types";

interface ApplicationDashboardProps {
  applications: ApplicationData[];
  onStatusChange: (id: string, status: Status) => void;
}

const statusVariant: Record<Status, "default" | "secondary" | "destructive"> = {
  Approved: "default",
  Pending: "secondary",
  Rejected: "destructive",
};

export function ApplicationDashboard({ applications, onStatusChange }: ApplicationDashboardProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>আবেদন আইডি</TableHead>
            <TableHead>আবেদনকারীর নাম</TableHead>
            <TableHead>জমার তারিখ</TableHead>
            <TableHead>স্ট্যাটাস</TableHead>
            <TableHead className="text-right">פעולות</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => (
            <TableRow key={app.id}>
              <TableCell className="font-mono">{app.id}</TableCell>
              <TableCell>{app.name_bn}</TableCell>
              <TableCell>{new Date(app.submissionDate).toLocaleDateString("bn-BD")}</TableCell>
              <TableCell>
                <Badge variant={statusVariant[app.status]}>{app.status}</Badge>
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
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Approved")}>
                      অনুমোদিত
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Pending")}>
                      বিবেচনাধীন
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onStatusChange(app.id, "Rejected")}>
                      প্রত্যাখ্যাত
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
