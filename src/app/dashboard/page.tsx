"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { AddressInfo } from "@/lib/types";
import './dashboard.css';
import DashboardStats from "@/components/dashboard-stats";
import RecentApplications from "@/components/recent-applications";
import ApplicationChart from "@/components/application-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
    const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);

     useEffect(() => {
        const storedUnionInfo = localStorage.getItem('selectedUnion');
        if (storedUnionInfo) {
        setUnionInfo(JSON.parse(storedUnionInfo));
        }
    }, []);

  return (
    <div>
        <div className="full-header">
            <div className="topbar">
                <div className="system-name">
                 {unionInfo ? `${unionInfo.union_bn}, ${unionInfo.upazila}, ${unionInfo.district}` : 'ড্যাশবোর্ড'}
                </div>
            </div>
        </div>

        <div className="wrapper">
            <div className="sidebar">
                <h2>মেনু</h2>
                <Link href="/citizen-info">নাগরিক সনদ</Link>
                <Link href="/character-certificate">চারিত্রিক সনদ</Link>
                <Link href="/family-certificate">পারিবারিক সনদ</Link>
                <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link>
                <Link href="/heir-certificate">ওয়ারিশ সনদ</Link>
                <Link href="/trade-license">ট্রেড লাইসেন্স</Link>
                <Link href="/same-name-certificate">একই নামের প্রত্যয়ন পত্র</Link>
            </div>

            <div className="main">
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
            </div>
        </div>
    </div>
  );
}
