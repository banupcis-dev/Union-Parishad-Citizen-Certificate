
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, Timestamp } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { firebaseApp } from "@/lib/firebase/config";
import type { TransactionData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

const db = getFirestore(firebaseApp);

async function getTransactions(): Promise<(TransactionData & { id: string })[]> {
  const q = query(
    collection(db, "transactions"),
    orderBy("transactionDate", "desc")
  );
  const querySnapshot = await getDocs(q);
  const transactions = querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      transactionDate: data.transactionDate?.toDate() || new Date(),
    } as unknown as (TransactionData & { id: string });
  });
  
  return transactions;
}

export default function TransactionRegisterPage() {
  const [data, setData] = useState<(TransactionData & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const transactions = await getTransactions();
      setData(transactions);
      setLoading(false);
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
