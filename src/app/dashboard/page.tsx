
"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { AddressInfo } from "@/lib/types";
import './dashboard.css';
import DashboardStats from "@/components/dashboard-stats";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, Lock, ChevronDown, Settings, FileText, UserPlus } from "lucide-react";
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
                <Link href="/banupcis" className="logout-text">Logout</Link>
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
                <Link href="/dashboard" className="dashboard-link"><span>ড্যাশবোর্ড</span></Link>
                
                <Collapsible open={isMenuOpen} onOpenChange={setIsMenuOpen} className="w-full">
                  <CollapsibleTrigger className="w-full sidebar-menu-trigger">
                      <div className="sidebar-header">
                        <h2>নাগরিক সেবার জন্য নির্বাচন করুনঃ</h2>
                        <ChevronDown className={`chevron-icon ${isMenuOpen ? 'open' : ''}`} />
                      </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="sidebar-menu">
                    <Link href="/citizen-info"><span>নাগরিক সনদ</span></Link>
                    <Link href="/character-certificate"><span>চারিত্রিক সনদ</span></Link>
                    <Link href="/family-certificate"><span>পারিবারিক সনদ</span></Link>
                    <Link href="/annual-income-certificate"><span>বার্ষিক আয়ের সনদ</span></Link>
                    <Link href="/heir-certificate"><span>ওয়ারিশ সনদ</span></Link>
                    <Link href="/trade-license"><span>ট্রেড লাইসেন্স</span></Link>
                    <Link href="/married-certificate"><span>বিবাহিত সনদ</span></Link>
                    <Link href="/unmarried-certificate"><span>অবিবাহিত সনদ</span></Link>
                    <Link href="/single-married-certificate"><span>একমাত্র বিবাহিত সনদ</span></Link>
                    <Link href="/same-name-certificate"><span>একই নামের সনদ</span></Link>
                   </CollapsibleContent>
                </Collapsible>
                
                <Link href="#">
                  <UserPlus />
                  <span>রেজিষ্ট্রার</span>
                </Link>
                <Link href="#">
                  <FileText />
                  <span>প্রতিবেদন</span>
                </Link>
                <Link href="#">
                  <Settings />
                  <span>Settings</span>
                </Link>
                <Link href="/banupcis">
                  <LogOut />
                  <span>Logout</span>
                </Link>
            </div>

            <div className="main">
                 <div className="cards">
                    <DashboardStats />
                </div>
                <div className="grid-container mt-5">
                    {/* Main content goes here */}
                </div>
            </div>
        </div>
    </div>
  );
}
