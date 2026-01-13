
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
      <div className="grid-container mt-5">
        <Card className="grid-large">
          <CardHeader>
            <CardTitle>সাম্প্রতিক আবেদনসমূহ</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <RecentApplications />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>মাসিক আবেদনের হার</CardTitle>
            <CardDescription>
              গত ৬ মাসের আবেদনপত্রের পরিসংখ্যান দেখুন।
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
