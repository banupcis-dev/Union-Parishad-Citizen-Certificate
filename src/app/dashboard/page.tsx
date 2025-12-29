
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Lock } from "lucide-react";

export default function DashboardPage() {
    const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

     useEffect(() => {
        const storedUnionInfo = localStorage.getItem('selectedUnion');
        if (storedUnionInfo) {
          setUnionInfo(JSON.parse(storedUnionInfo));
        }
    }, []);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

  return (
    <div>
      <div className="full-header">
        <div className="topbar">
          <div className="header-left">
            <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
            <div className="system-name">Welcome to Banupcis</div>
          </div>
          <div className="header-center">
            <div className="info-text">
                তথ্য দেখতে সমস্যা হলে কী বোর্ডের Ctrl + Shift + R চাপুন <br/>
                অথবা ব্রাউজারের হিস্ট্রি এবং ক্যাশ সম্পূর্ণরূপে ক্লিয়ার করুন
            </div>
          </div>
          <div className="header-right">
            <div className="logout-box">
                <Lock className="logout-icon" />
                <Link href="#" className="logout-text">Logout</Link>
            </div>
            <div className="user-info">
              <span className="user-role">ইউপি প্রশাসনিক কর্মকর্তা</span>
              <span className="union-name">{unionInfo ? `${unionInfo.union_bn}` : 'ঘারমোড়া ইউনিয়ন পরিষদ'}</span>
            </div>
            <div className="profile-menu">
               <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="ব্যবহারকারী" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </div>

        <div className="wrapper">
            <div className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
                <h2>মেনু</h2>
                <Link href="/citizen-info">নাগরিক সনদ</Link>
                <Link href="/character-certificate">চারিত্রিক সনদ</Link>
                <Link href="/family-certificate">পারিবারিক সনদ</Link>
                <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link>
                <Link href="/heir-certificate">ওয়ারিশ সনদ</Link>
                <Link href="/trade-license">ট্রেড লাইসেন্স</Link>
                <Link href="/same-name-certificate">একই নামের সনদ</Link>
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
