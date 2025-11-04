
"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, CheckCircle, Clock, XCircle } from "lucide-react";

export default function DashboardStats() {
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">মোট আবেদন</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">৪৫,২৩১</div>
          <p className="text-xs text-muted-foreground">
            গত মাসের থেকে +২০.১% বেশি
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">অনুমোদিত আবেদন</CardTitle>
          <CheckCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+৩৪,০১৪</div>
          <p className="text-xs text-muted-foreground">
            গত মাসের থেকে +১৮.১% বেশি
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">অমীমাংসিত আবেদন</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+১০,২৩২</div>
          <p className="text-xs text-muted-foreground">
            গত মাসের থেকে +১৯% বেশি
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">বাতিল আবেদন</CardTitle>
          <XCircle className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">+৯৮৫</div>
          <p className="text-xs text-muted-foreground">গত মাসের থেকে +২% কম</p>
        </CardContent>
      </Card>
    </>
  );
}
