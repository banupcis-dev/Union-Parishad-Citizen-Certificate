
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import DashboardStats from "@/components/dashboard-stats";
import RecentApplications from "@/components/recent-applications";
import ApplicationChart from "@/components/application-chart";


export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <DashboardStats />
          </div>
          <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
            <Card className="xl:col-span-2">
              <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                  <CardTitle>সাম্প্রতিক আবেদনসমূহ</CardTitle>
                  <CardDescription>
                    আপনার ইউনিয়ন পরিষদে সম্প্রতি জমা হওয়া আবেদনসমূহ।
                  </CardDescription>
                </div>
                <Button asChild size="sm" className="ml-auto gap-1">
                  <Link href="#">
                    সব দেখুন
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardHeader>
              <CardContent>
                <RecentApplications />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>আবেদনপত্র বিশ্লেষণ</CardTitle>
                <CardDescription>
                  গত ৬ মাসের আবেদনপত্রের পরিসংখ্যান নিচে দেখানো হলো।
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ApplicationChart />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
