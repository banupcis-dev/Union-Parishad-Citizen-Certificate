
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import ApplicationChart from "@/components/application-chart";
import RecentApplications from "@/components/recent-applications";
import DashboardStats from "@/components/dashboard-stats";
import { useEffect, useState } from "react";
import { AddressInfo } from "@/lib/types";

export default function DashboardPage() {
    const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

     useEffect(() => {
        const storedUnionInfo = localStorage.getItem('selectedUnion');
        if (storedUnionInfo) {
        setUnionInfo(JSON.parse(storedUnionInfo));
        }
    }, []);

  return (
    <main className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <h1 className="font-headline text-2xl font-bold">
            {unionInfo ? `${unionInfo.union_bn}, ${unionInfo.upazila}, ${unionInfo.district}` : 'ড্যাশবোর্ড'}
          </h1>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <Tabs defaultValue="all">
            <div className="flex items-center">
              <TabsList>
                <TabsTrigger value="all">সকল আবেদন</TabsTrigger>
                <TabsTrigger value="approved">অনুমোদিত</TabsTrigger>
                <TabsTrigger value="pending">অমীমাংসিত</TabsTrigger>
                <TabsTrigger value="rejected" className="hidden sm:flex">
                  বাতিল
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="all">
              <Card x-chunk="dashboard-06-chunk-0">
                <CardHeader>
                  <CardTitle>আবেদনসমূহ</CardTitle>
                  <CardDescription>
                    আপনার ইউনিয়ন পরিষদে জমা হওয়া আবেদনপত্রগুলো পরিচালনা করুন।
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                      <DashboardStats />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                        <Card className="col-span-4">
                            <CardHeader>
                            <CardTitle>সাম্প্রতিক আবেদনসমূহ</CardTitle>
                            </CardHeader>
                            <CardContent className="pl-2">
                                <RecentApplications />
                            </CardContent>
                        </Card>
                        <Card className="col-span-3">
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
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </main>
  );
}
