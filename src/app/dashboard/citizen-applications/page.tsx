
"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, where, Timestamp } from "firebase/firestore";
import { getFirestore } from "firebase/firestore";
import { firebaseApp } from "@/lib/firebase/config";
import type { ApplicationData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";

const db = getFirestore(firebaseApp);

async function getApplications(): Promise<ApplicationData[]> {
  const q = query(
    collection(db, "applications"),
    where("certificate_type", "==", "নাগরিক সনদ")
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

  // Sort applications by submissionDate in descending order
  apps.sort((a, b) => new Date(b.submissionDate).getTime() - new Date(a.submissionDate).getTime());

  const formattedApps = apps.map(app => ({
      ...app,
      submissionDate: new Date(app.submissionDate).toLocaleDateString('bn-BD'),
  }));

  return formattedApps;
}

export default function CitizenApplicationsPage() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const applications = await getApplications();
      setData(applications);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return <p>আবেদনপত্র লোড হচ্ছে...</p>;
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-headline text-3xl font-bold text-primary mb-8">
            নাগরিক সনদের আবেদনসমূহ
        </h1>
        <DataTable columns={columns} data={data} />
      </div>
    </main>
  );
}
