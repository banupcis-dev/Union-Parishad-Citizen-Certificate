
"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { AddressInfo } from "@/lib/types";
import './dashboard.css';
import DashboardStats from "@/components/dashboard-stats";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Lock, ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DashboardPage() {
    const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(true);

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
                 <Collapsible open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                  <CollapsibleTrigger className="w-full">
                      <div className="sidebar-header">
                        <h2>ড্যাশবোর্ড</h2>
                        <ChevronDown className={`chevron-icon ${isMenuOpen ? 'open' : ''}`} />
                      </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="sidebar-menu">
                    <p className="sidebar-subtitle">নাগরিক সেবার জন্য নির্বাচন করুনঃ</p>
                    <Link href="/citizen-info">নাগরিক সনদ</Link>
                    <Link href="/character-certificate">চারিত্রিক সনদ</Link>
                    <Link href="/family-certificate">পারিবারিক সনদ</Link>
                    <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদ</Link>
                    <Link href="/heir-certificate">ওয়ারিশ সনদ</Link>
                    <Link href="/trade-license">ট্রেড লাইসেন্স</Link>
                    <Link href="/married-certificate">বিবাহিত সনদ</Link>
                    <Link href="/unmarried-certificate">অবিবাহিত সনদ</Link>
                    <Link href="/single-married-certificate">একমাত্র বিবাহিত সনদ</Link>
                    <Link href="/same-name-certificate">একই নামের সনদ</Link>
                   </CollapsibleContent>
                </Collapsible>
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
                           {/* Future content will go here */}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    </div>
  );
}
