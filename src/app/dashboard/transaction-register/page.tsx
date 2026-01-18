
"use client";

import { useEffect, useState } from "react";
import { getTransactions, getCitizenApplications } from "@/lib/firebase/services";
import type { TransactionData, ApplicationData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

// New type for the combined data
export type EnrichedTransaction = TransactionData & { 
  id: string;
  applicant_name_bn?: string;
  father_name_bn?: string;
  mother_name_bn?: string;
};

export default function TransactionRegisterPage() {
  const [data, setData] = useState<EnrichedTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [transactions, applications] = await Promise.all([
          getTransactions(),
          getCitizenApplications()
        ]);
        
        const applicationsMap = new Map<string, ApplicationData>();
        applications.forEach(app => {
          applicationsMap.set(app.id, app);
        });

        const enrichedData = transactions.map(transaction => {
          const application = applicationsMap.get(transaction.applicationId);
          return {
            ...transaction,
            applicant_name_bn: application?.formData.name_bn,
            father_name_bn: application?.formData.father_name_bn,
            mother_name_bn: application?.formData.mother_name_bn,
          };
        });

        setData(enrichedData);
      } catch(err) {
        console.error("Failed to fetch transactions or applications", err)
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return <p>লেনদেনের তথ্য লোড হচ্ছে...</p>;
  }

  return (
    <div className="mx-auto max-w-7xl">
        <h1 className="font-headline text-3xl font-bold text-primary mb-8">
            নাগরিক সনদের লেনদেন রেজিস্টার
        </h1>
        <DataTable columns={columns} data={data} />
      </div>
  );
}
