
"use client";

import { useEffect, useState } from "react";
import { getCitizenApplications } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Book } from "lucide-react";
import { errorEmitter } from "@/lib/firebase/error-emitter";

export default function CitizenApplicationsPage() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const applications = await getCitizenApplications();
        setData(applications);
      } catch(err) {
        console.error("Failed to fetch citizen applications", err);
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

  if (loading) {
    return <p>আবেদনপত্র লোড হচ্ছে...</p>;
  }

  return (
    <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-headline text-3xl font-bold text-primary">
              নাগরিক সনদের আবেদনসমূহ
          </h1>
          <Button asChild>
            <Link href="/citizen-certificate-book">
              <Book className="mr-2 h-4 w-4" />
              নাগরিক সনদের বই দেখুন
            </Link>
          </Button>
        </div>
        <DataTable columns={columns} data={data} />
      </div>
  );
}
