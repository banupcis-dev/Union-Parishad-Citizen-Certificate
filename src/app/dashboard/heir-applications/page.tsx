
"use client";

import { useEffect, useState } from "react";
import { getHeirApplications } from "@/lib/firebase/services";
import type { ApplicationData } from "@/lib/types";
import { DataTable } from "@/components/data-table";
import { columns } from "./columns";
import { errorEmitter } from "@/lib/firebase/error-emitter";
import DashboardStats from "@/components/dashboard-stats";
import ApplicationChart from "@/components/application-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const CERTIFICATE_TYPE = "ওয়ারিশ সনদ";

export default function HeirApplicationsPage() {
  const [data, setData] = useState<ApplicationData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const applications = await getHeirApplications();
        setData(applications);
      } catch(err) {
        console.error("Failed to fetch heir applications", err);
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

  return (
    <div className="mx-auto max-w-7xl space-y-8">
       <div className="flex items-center justify-between mb-8">
          <h1 className="font-headline text-3xl font-bold text-primary">
              ওয়ারিশ সনদ ড্যাশবোর্ড
          </h1>
        </div>
        
        <div className="cards">
            <DashboardStats certificateType={CERTIFICATE_TYPE} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>আবেদনপত্রের তালিকা</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? <p>আবেদনপত্র লোড হচ্ছে...</p> : <DataTable columns={columns} data={data} />}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>মাসিক আবেদনের হার</CardTitle>
                    <CardDescription>
                    গত ৬ মাসের আবেদনপত্রের পরিসংখ্যান।
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ApplicationChart certificateType={CERTIFICATE_TYPE} />
                </CardContent>
            </Card>
        </div>
      </div>
  );
}
