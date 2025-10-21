"use client";

import { useState } from "react";
import { Loader2, RefreshCcw, Search } from "lucide-react";
import type { ApplicationData } from "@/app/page";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import Image from "next/image";

interface ApplicationSearchProps {
  onSearch: (id: string) => Promise<void>;
  foundApplication: ApplicationData | null;
  searchError: string | null;
  onReset: () => void;
}

export default function ApplicationSearch({
  onSearch,
  foundApplication,
  searchError,
  onReset,
}: ApplicationSearchProps) {
  const [searchId, setSearchId] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async () => {
    if (!searchId) return;
    setIsSearching(true);
    await onSearch(searchId);
    setIsSearching(false);
  };
  
  const getDeliveryDate = () => {
    if (!foundApplication) return '';
    const submissionDate = new Date(foundApplication.submissionDate);
    submissionDate.setDate(submissionDate.getDate() + 15);
    return submissionDate.toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 text-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">আবেদন খুঁজুন</CardTitle>
          <CardDescription>আপনার আবেদনের আইডি দিয়ে তথ্য খুঁজুন।</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex w-full items-center space-x-2">
            <Input
              type="text"
              placeholder="আবেদন আইডি"
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              className="flex-grow"
            />
            <Button onClick={handleSearch} disabled={isSearching || !searchId}>
              {isSearching ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
      
      {searchError && (
        <Alert variant="destructive" className="w-full max-w-lg">
          <AlertTitle>ত্রুটি</AlertTitle>
          <AlertDescription>{searchError}</AlertDescription>
        </Alert>
      )}

      {foundApplication && (
        <Card className="mt-6 w-full max-w-lg text-left animate-in fade-in-50">
          <CardHeader>
            <CardTitle className="font-headline text-xl">আবেদনের তথ্য</CardTitle>
            <CardDescription>আপনার আবেদনের বিস্তারিত নিচে দেওয়া হলো।</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             {foundApplication.photo && (
                <Image src={foundApplication.photo} alt="Applicant's Photo" width={100} height={100} className="rounded-md mx-auto" />
             )}
            <div><span className="font-semibold">আবেদন আইডি:</span> <span className="font-mono">{foundApplication.id}</span></div>
            <div><span className="font-semibold">নাম:</span> {foundApplication.name_bn} / {foundApplication.name_en}</div>
            <div><span className="font-semibold">জন্ম তারিখ:</span> {new Date(foundApplication.dob).toLocaleDateString('bn-BD')}</div>
            <div><span className="font-semibold">পিতার নাম:</span> {foundApplication.father_name_bn}</div>
            <div><span className="font-semibold">মাতার নাম:</span> {foundApplication.mother_name_bn}</div>
            <div className="border-t pt-4 mt-4">
                 <p><strong>আবেদন জমা দেওয়ার তারিখ:</strong> {new Date(foundApplication.submissionDate).toLocaleDateString('bn-BD')}</p>
                 <p><strong>সনদপত্র পাওয়ার সম্ভাব্য তারিখ:</strong> {getDeliveryDate()}</p>
            </div>
          </CardContent>
        </Card>
      )}

       <Button onClick={onReset} className="mt-6">
        <RefreshCcw className="mr-2 h-4 w-4" />
        {foundApplication || searchError ? "নতুন অনুসন্ধান" : "ফিরে যান"}
      </Button>

    </div>
  );
}
