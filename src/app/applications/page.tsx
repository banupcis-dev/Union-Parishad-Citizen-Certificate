
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getAllSubmittedApplications } from "@/app/actions";
import type { ApplicationData } from "@/lib/types";
import { Eye } from "lucide-react";

export default function AllApplicationsPage() {
  const [applications, setApplications] = useState<ApplicationData[]>([]);

  useEffect(() => {
    async function fetchApplications() {
      const apps = await getAllSubmittedApplications();
      setApplications(apps);
    }
    fetchApplications();
  }, []);

  return (
    <div className="container mx-auto py-10">
       <div className="text-center mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">জমাকৃত সকল আবেদন</h1>
        <p className="text-muted-foreground mt-2">এখানে সকল জমাকৃত আবেদনের তালিকা দেখতে পাবেন।</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {applications.map((app) => (
          <Card key={app.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{app.name_bn}</CardTitle>
              <CardDescription>পিতার নাম: {app.father_name_bn}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
               <p className="text-sm text-muted-foreground">গ্রাম: {app.permanent_address.village}</p>
               <p className="text-sm text-muted-foreground">আবেদনের তারিখ: {new Date(app.submissionDate).toLocaleDateString('bn-BD')}</p>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/application/${app.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  আবেদন দেখুন
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
       <div className="text-center mt-12">
            <Button asChild variant="outline">
                <Link href="/">মূল পাতায় ফিরুন</Link>
            </Button>
        </div>
    </div>
  );
}
