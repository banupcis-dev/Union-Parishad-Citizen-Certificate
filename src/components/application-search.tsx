"use client";

import { useState } from "react";
import { Loader2, RefreshCcw, Search, Printer } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import Image from "next/image";
import { ApplicationData } from "@/lib/types";
import { ApplicationDetails } from "./application-details";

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
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 text-center">
      <Card className="w-full max-w-lg no-print">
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
        <Alert variant="destructive" className="w-full max-w-lg no-print">
          <AlertTitle>ত্রুটি</AlertTitle>
          <AlertDescription>{searchError}</AlertDescription>
        </Alert>
      )}

      {foundApplication && (
        <div id="printable-area">
            <ApplicationDetails applicationData={foundApplication} />
        </div>
      )}
      
       <div className="flex gap-4 no-print mt-6">
        <Button onClick={onReset}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            {foundApplication || searchError ? "নতুন অনুসন্ধান" : "ফিরে যান"}
        </Button>
        {foundApplication && (
            <Button variant="outline" onClick={handlePrint}>
                <Printer className="mr-2 h-4 w-4" />
                প্রিন্ট করুন
            </Button>
        )}
       </div>

    </div>
  );
}
