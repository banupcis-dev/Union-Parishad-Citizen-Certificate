"use client";

import { useEffect, useState } from "react";
import { getApprovedHeirApplications } from "@/lib/firebase/services";
import type { ApplicationData, Heir } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import type { z } from "zod";
import { HeirCertificateSchema } from "@/lib/schema";
import { errorEmitter } from "@/lib/firebase/error-emitter";


const ITEMS_PER_PAGE = 10;
const TOTAL_PAGES = 200;

export default function HeirCertificateBook() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const applications = await getApprovedHeirApplications();
        setData(applications);
      } catch (err: any) {
        console.error(err);
        if (err.name !== 'FirestorePermissionError') {
          setError("তালিকা লোড করা সম্ভব হয়নি।");
        }
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    const handleUpdate = () => fetchData();
    errorEmitter.on('application-updated', handleUpdate);

    return () => {
      errorEmitter.off('application-updated', handleUpdate);
    };
  }, []);

  const flattenedData = data.flatMap(app => {
    const formData = app.formData as z.infer<typeof HeirCertificateSchema>;
    if (!formData || !Array.isArray(formData.heirs)) {
        return [];
    }
    return formData.heirs.map((heir: Heir) => ({
      appId: app.id,
      submissionDate: app.submissionDate,
      deceasedName: formData.deceased_name_bn,
      deceasedFather: formData.deceased_father_name_bn,
      deceasedVillage: formData.deceased_permanent_address.village,
      heir: heir
    }));
  });

  const totalItems = flattenedData.length;
  const totalPages = Math.min(TOTAL_PAGES, Math.ceil(totalItems / ITEMS_PER_PAGE));
  
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = flattenedData.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return (
        <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8 space-y-4">
            <div className="overflow-x-auto">
                <Table className="min-w-full divide-y divide-gray-200">
                    <TableHeader>
                        <TableRow>
                            {[...Array(11)].map((_, i) => <TableHead key={i}><Skeleton className="h-5 w-full" /></TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {[...Array(ITEMS_PER_PAGE)].map((_, i) => (
                            <TableRow key={`skl-${i}`}>
                                {[...Array(11)].map((_, j) => <TableCell key={j}><Skeleton className="h-5 w-full" /></TableCell>)}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <div className="mt-4 flex items-center justify-between">
                <Skeleton className="h-8 w-24" />
                <div className="flex items-center gap-2">
                    <Skeleton className="h-8 w-24" />
                    <Skeleton className="h-8 w-24" />
                </div>
            </div>
        </div>
    );
  }

  if (error) {
    return <p className="text-destructive">{error}</p>;
  }

  return (
    <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
      <div className="overflow-x-auto">
        <Table className="min-w-full divide-y divide-gray-200">
          <TableHeader>
            <TableRow>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">নিবন্ধনের তারিখ</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">সনদ নং</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">মৃত ব্যক্তির নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">পিতার নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">গ্রাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">ওয়ারিশের ক্রমিক নং</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">ওয়ারিশের নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">সম্পর্ক</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">জন্ম তারিখ</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">বর্তমান অবস্থা</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">মন্তব্য</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200 bg-white">
            {currentData.map((item) => (
              <TableRow key={`${item.appId}-${item.heir.serial_no}`}>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.submissionDate}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.appId}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.deceasedName}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.deceasedFather}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.deceasedVillage}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.heir.serial_no}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.heir.name}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.heir.relation}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{new Date(item.heir.dob).toLocaleDateString('bn-BD')}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.heir.status}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{item.heir.comment || ''}</TableCell>
              </TableRow>
            ))}
             {Array.from({ length: Math.max(0, ITEMS_PER_PAGE - currentData.length) }).map((_, index) => (
                <TableRow key={`placeholder-${index}`} className="h-[65px]">
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                    <TableCell className="px-2 py-4">&nbsp;</TableCell>
                </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
       <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          পাতা {currentPage} / {totalPages}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
            পূর্ববর্তী
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            পরবর্তী
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
