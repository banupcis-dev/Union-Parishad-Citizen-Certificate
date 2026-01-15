
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where, orderBy, Timestamp } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { firebaseApp } from "@/lib/firebase/config";
import type { ApplicationData } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const db = getFirestore(firebaseApp);
const ITEMS_PER_PAGE = 10;
const TOTAL_PAGES = 200;

async function getApprovedApplications(): Promise<ApplicationData[]> {
  const q = query(
    collection(db, "applications"),
    where("certificate_type", "==", "নাগরিক সনদ"),
    where("status", "==", "Approved"),
    orderBy("submissionDate", "desc")
  );
  const querySnapshot = await getDocs(q);
  const apps = querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      submissionDate: (data.submissionDate as Timestamp)?.toDate() || new Date(),
    } as unknown as ApplicationData;
  });

  return apps.map(app => ({
    ...app,
    submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
  }));
}

export default function CitizenCertificateBook() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const applications = await getApprovedApplications();
      setData(applications);
      setLoading(false);
    }
    fetchData();
  }, []);

  const totalItems = data.length;
  const totalPages = Math.min(TOTAL_PAGES, Math.ceil(totalItems / ITEMS_PER_PAGE));
  
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (loading) {
    return <p>তালিকা লোড হচ্ছে...</p>;
  }

  return (
    <div className="rounded-xl border bg-card p-4 shadow-lg sm:p-8">
      <div className="overflow-x-auto">
        <Table className="min-w-full divide-y divide-gray-200">
          <TableHeader>
            <TableRow>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">নিবন্ধনের তারিখ</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">সনদ নম্বর</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">নাগরিকের নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">পিতার নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">মাতার নাম</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">জন্ম তারিখ</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">লিঙ্গ</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">ওয়ার্ড নং</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">জন্ম স্থানের ঠিকানা</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">স্থায়ী ঠিকানা</TableHead>
              <TableHead className="px-2 py-3 text-left text-xs font-medium uppercase tracking-wider">মন্তব্য</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-gray-200 bg-white">
            {currentData.map((app, index) => (
              <TableRow key={app.id}>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.submissionDate}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.id}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.formData.name_bn}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.formData.father_name_bn}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.formData.mother_name_bn}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{new Date(app.formData.dob).toLocaleDateString('bn-BD')}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.formData.gender}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{app.formData.permanent_address.ward}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{`${app.formData.birth_address.village}, ${app.formData.birth_address.union}`}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm">{`${app.formData.permanent_address.village}, ${app.formData.permanent_address.union}`}</TableCell>
                <TableCell className="px-2 py-4 whitespace-nowrap text-sm"></TableCell>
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
