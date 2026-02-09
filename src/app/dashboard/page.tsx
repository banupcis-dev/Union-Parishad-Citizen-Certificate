
"use client";

import DashboardStats from "@/components/dashboard-stats";
import RecentApplications from "@/components/recent-applications";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ApplicationChart from "@/components/application-chart";

export default function DashboardPage() {
  return (
    <>
      <div className="cards">
        <DashboardStats />
      </div>
      <div className="grid-container mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>সাম্প্রতিক সকল আবেদন</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <RecentApplications />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>মাসিক আবেদনের হার</CardTitle>
            <CardDescription>
              গত ৬ মাসের সকল আবেদনপত্রের পরিসংখ্যান।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ApplicationChart />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
