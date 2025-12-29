
"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { AddressInfo } from "@/lib/types";
import './dashboard.css';
import DashboardStats from "@/components/dashboard-stats";
import {
  Card,
  CardContent,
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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const applications = [
  {
    name: "মোঃ রহমত আলী",
    certificateType: "নাগরিকত্ব সনদ",
    phone: "০১৭********",
    avatar: "https://github.com/shadcn.png",
  },
  {
    name: "ফাতেমা বেগম",
    certificateType: "ওয়ারিশ সনদ",
    phone: "০১৯********",
    avatar: "https://github.com/shadcn.png",
  },
  {
    name: "আব্দুল করিম",
    certificateType: "ট্রেড লাইসেন্স",
    phone: "০১৮********",
    avatar: "https://github.com/shadcn.png",
  },
  {
    name: "সুমন আহমেদ",
    certificateType: "নাগরিকত্ব সনদ",
    phone: "০১৫********",
    avatar: "https://github.com/shadcn.png",
  },
  {
    name: "নাসরিন সুলতানা",
    certificateType: "পারিবারিক সনদ",
    phone: "০১৬********",
    avatar: "https://github.com/shadcn.png",
  },
];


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
            <div className="system-name">Welcome to Banupcis</div>
          </div>
          <div className="header-center">
            <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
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
                <h2>ড্যাশবোর্ড</h2>
                <Link href="/citizen-info">নাগরিক সনদ</Link>
                <Link href="/character-certificate">চারিত্রিক সনদ</Link>
                <Link href="/family-certificate">পারিবারিক সনদ</Link>
                <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link>
                <Link href="/heir-certificate">ওয়ারিশ সনদ</Link>
                <Link href="/trade-license">ট্রেড লাইসেন্স</Link>
            </div>

            <div className="main">
                 <div className="cards">
                    <DashboardStats />
                </div>
                 <div className="grid-container mt-5">
                    <Card className="grid-large">
                        <CardHeader>
                          <CardTitle>নাগরিক তথ্যসমূহঃ</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                           <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>ছবি</TableHead>
                                  <TableHead>আবেদনকারীর নাম</TableHead>
                                  <TableHead>সনদের ধরণ</TableHead>
                                  <TableHead>মোবাইল নম্বর</TableHead>
                                  <TableHead className="text-right">বিস্তারিত</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {applications.map((app, index) => (
                                  <TableRow key={index}>
                                    <TableCell>
                                      <Avatar className="h-10 w-10">
                                        <AvatarImage src={app.avatar} alt={app.name} />
                                        <AvatarFallback>{app.name.charAt(0)}</AvatarFallback>
                                      </Avatar>
                                    </TableCell>
                                    <TableCell>{app.name}</TableCell>
                                    <TableCell>{app.certificateType}</TableCell>
                                    <TableCell>{app.phone}</TableCell>
                                    <TableCell className="text-right">
                                      <Button variant="outline" size="sm">দেখুন</Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
