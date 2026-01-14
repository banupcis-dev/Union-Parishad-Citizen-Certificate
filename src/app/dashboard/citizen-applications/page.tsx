
"use client";

import { useState } from "react";
import ApplicationList from "@/components/application-list";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function CitizenApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const handleSearch = () => {
    setSubmittedSearch(searchTerm);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="font-headline text-3xl font-bold text-primary">
            নাগরিক সনদের আবেদনসমূহ
          </h1>
          <div className="flex w-full max-w-sm items-center space-x-2">
            <Input 
              type="text" 
              placeholder="আবেদন আইডি বা নাম দিয়ে খুঁজুন..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={handleKeyPress}
            />
            <Button type="button" onClick={handleSearch}>
              <Search className="mr-2 h-4 w-4" />
              অনুসন্ধান
            </Button>
          </div>
        </div>
        <ApplicationList certificateType="নাগরিক সনদ" searchTerm={submittedSearch} />
      </div>
    </main>
  );
}
