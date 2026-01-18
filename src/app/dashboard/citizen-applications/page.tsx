
"use client";

import { useEffect, useState } from "react";
import { getCitizenApplications } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

export default function CitizenApplicationsPage() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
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
  }, []);

  if (loading) {
    return <p>আবেদনপত্র লোড হচ্ছে...</p>;
  }

  return (
    <div className="mx-auto max-w-7xl">
        <h1 className="font-headline text-3xl font-bold text-primary mb-8">
            নাগরিক সনদের আবেদনসমূহ
        </h1>
        <DataTable columns={columns} data={data} />
      </div>
  );
}
