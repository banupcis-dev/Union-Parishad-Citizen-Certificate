
"use client";

import { useEffect, useState } from "react";
import { getTransactions } from "@/lib/firebase/services";
import type { TransactionData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

export default function TransactionRegisterPage() {
  const [data, setData] = useState<(TransactionData & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const transactions = await getTransactions();
        setData(transactions);
      } catch(err) {
        console.error("Failed to fetch transactions", err)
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
            লেনদেন রেজিস্টার
        </h1>
        <DataTable columns={columns} data={data} />
      </div>
  );
}
