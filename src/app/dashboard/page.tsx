
"use client";

import { useEffect, useState } from "react";
import Link from 'next/link';
import { AddressInfo } from "@/lib/types";
import './dashboard.css';
import DashboardStats from "@/components/dashboard-stats";
import RecentApplications from "@/components/recent-applications";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogOut, ChevronDown, Settings, FileText, UserPlus, User as UserIcon, Files, Minus, ChevronRight, File, Copy, Edit, FileCheck } from "lucide-react";
import { BanupcisLogo } from "@/components/banupcis-logo";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ApplicationChart from "@/components/application-chart";

interface UserInfo {
    userName: string;
    userRole: string;
    photo: string;
}

export default function DashboardPage() {
    const [unionInfo, setUnionInfo] = useState<AddressInfo | null>(null);
    const [userInfo, setUserInfo] = useState<UserInfo>({
        userName: "ইউপি প্রশাসনিক কর্মকর্তা",
        userRole: "ঘারমোড়া ইউনিয়ন পরিষদ",
        photo: "https://github.com/shadcn.png",
    });
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

     useEffect(() => {
        const storedUnionInfo = localStorage.getItem('selectedUnion');
        if (storedUnionInfo) {
          setUnionInfo(JSON.parse(storedUnionInfo));
        }
        
        const storedUserInfo = localStorage.getItem("userInfo");
        if (storedUserInfo) {
          const userInfo = JSON.parse(storedUserInfo);
          setUserInfo(userInfo);
        }
    }, []);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    const handleMenuToggle = (name: string) => {
        setOpenMenu(openMenu === name ? null : name);
    };
    
    const handleSubMenuToggle = (name: string) => {
        setOpenSubMenu(openSubMenu === name ? null : name);
    };

  return (
    <div>
      <div className="full-header">
        <div className="topbar">
          <div className="header-left">
            <div className="flex items-center gap-2">
                <BanupcisLogo className="h-16 w-16" />
            </div>
          </div>
          <div className="header-center">
            <button className="toggle-btn" onClick={toggleSidebar}>☰</button>
            <div className="info-text">
                তথ্য দেখতে সমস্যা হলে কী বোর্ডের Ctrl + Shift + R চাপুন <br/>
                অথবা ব্রাউজারের হিস্ট্রি এবং ক্যাশ সম্পূর্ণরূপে ক্লিয়ার করুন
            </div>
          </div>
          <div className="header-right">
             <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="profile-menu flex items-center cursor-pointer">
                  <div className="user-info">
                    <span className="user-role">{userInfo.userName}</span>
                    <span className="union-name">{unionInfo ? `${unionInfo.union_bn}` : userInfo.userRole}</span>
                  </div>
                  <Avatar>
                    <AvatarImage src={userInfo.photo} alt="ব্যবহারকারী" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>প্রোফাইল</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>সেটিংস</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/banupcis">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>লগআউট</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

        <div className="wrapper">
            <div className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
                 <Link href="/dashboard" className="dashboard-link"><span>ড্যাশবোর্ড</span></Link>
                
                 <Collapsible open={openMenu === 'services'} onOpenChange={() => handleMenuToggle('services')} className="w-full collapsible-container">
                    <CollapsibleTrigger className="w-full sidebar-menu-trigger">
                        <div className="sidebar-header">
                            <h2 className="menu-title">
                                <FileText />
                                <span>নাগরিক সেবা নির্বাচন করুন</span>
                            </h2>
                           {openMenu === 'services' ? <Minus className={`chevron-icon`} /> : <ChevronDown className={`chevron-icon`} /> }
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="sidebar-menu">
                        <Collapsible open={openSubMenu === 'citizen-certificate'} onOpenChange={() => handleSubMenuToggle('citizen-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>নাগরিক সনদ</span>
                                    </h3>
                                    {openSubMenu === 'citizen-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/citizen-info">নাগরিক সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">নাগরিক সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">নাগরিক সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="/dashboard/citizen-applications">নাগরিক সনদের আবেদনসমূহ</Link>
                                <Link href="#">পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">নাগরিক সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                         <Collapsible open={openSubMenu === 'character-certificate'} onOpenChange={() => handleSubMenuToggle('character-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>চারিত্রিক সনদ</span>
                                    </h3>
                                    {openSubMenu === 'character-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/character-certificate">চারিত্রিক সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">চারিত্রিক সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">চারিত্রিক সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">চারিত্রিক সনদের আবেদনসমূহ</Link>
                                <Link href="#">চারিত্রিক সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">চারিত্রিক সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={openSubMenu === 'family-certificate'} onOpenChange={() => handleSubMenuToggle('family-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>পারিবারিক সনদ</span>
                                    </h3>
                                    {openSubMenu === 'family-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/family-certificate">পারিবারিক সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">পারিবারিক সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">পারিবারিক সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">পারিবারিক সনদের আবেদনসমূহ</Link>
                                <Link href="#">পারিবারিক সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">পারিবারিক সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={openSubMenu === 'annual-income-certificate'} onOpenChange={() => handleSubMenuToggle('annual-income-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>বার্ষিক আয়ের সনদ</span>
                                    </h3>
                                    {openSubMenu === 'annual-income-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">বার্ষিক আয়ের সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">বার্ষিক আয়ের সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">বার্ষিক আয়ের সনদের আবেদনসমূহ</Link>
                                <Link href="#">বার্ষিক আয়ের সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">বার্ষিক আয়ের সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={openSubMenu === 'heir-certificate'} onOpenChange={() => handleSubMenuToggle('heir-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>ওয়ারিশ সনদ</span>
                                    </h3>
                                    {openSubMenu === 'heir-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/heir-certificate">ওয়ারিশ সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">ওয়ারিশ সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">ওয়ারিশ সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">ওয়ারিশ সনদের আবেদনসমূহ</Link>
                                <Link href="#">ওয়ারিশ সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">ওয়ারিশ সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={openSubMenu === 'trade-license'} onOpenChange={() => handleSubMenuToggle('trade-license')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>ট্রেড লাইসেন্স</span>
                                    </h3>
                                    {openSubMenu === 'trade-license' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/trade-license">ট্রেড লাইসেন্সের জন্য আবেদন করুন</Link>
                                <Link href="#">ট্রেড লাইসেন্সের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">ট্রেড লাইসেন্সের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">ট্রেড লাইসেন্সের আবেদনসমূহ</Link>
                                <Link href="#">ট্রেড লাইসেন্স পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">ট্রেড লাইসেন্সের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>
                        
                        <Collapsible open={openSubMenu === 'married-certificate'} onOpenChange={() => handleSubMenuToggle('married-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>বিবাহিত সনদ</span>
                                    </h3>
                                    {openSubMenu === 'married-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/married-certificate">বিবাহিত সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">বিবাহিত সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">বিবাহিত সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">বিবাহিত সনদের আবেদনসমূহ</Link>
                                <Link href="#">বিবাহিত সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">বিবাহিত সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>
                        
                        <Collapsible open={openSubMenu === 'unmarried-certificate'} onOpenChange={() => handleSubMenuToggle('unmarried-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>অবিবাহিত সনদ</span>
                                    </h3>
                                    {openSubMenu === 'unmarried-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/unmarried-certificate">অবিবাহিত সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">অবিবাহিত সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">অবিবাহিত সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">অবিবাহিত সনদের আবেদনসমূহ</Link>
                                <Link href="#">অবিবাহিত সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">অবিবাহিত সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>
                        
                        <Collapsible open={openSubMenu === 'single-married-certificate'} onOpenChange={() => handleSubMenuToggle('single-married-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>একমাত্র বিবাহিত সনদ</span>
                                    </h3>
                                    {openSubMenu === 'single-married-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/single-married-certificate">একমাত্র বিবাহিত সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">একমাত্র বিবাহিত সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">একমাত্র বিবাহিত সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">একমাত্র বিবাহিত সনদের আবেদনসমূহ</Link>
                                <Link href="#">একমাত্র বিবাহিত সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">একমাত্র বিবাহিত সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                        <Collapsible open={openSubMenu === 'same-name-certificate'} onOpenChange={() => handleSubMenuToggle('same-name-certificate')}>
                           <CollapsibleTrigger className="w-full sidebar-submenu-trigger">
                                <div className="submenu-header">
                                    <h3 className="submenu-title">
                                        <File className="mr-2"/>
                                        <span>একই নামের সনদ</span>
                                    </h3>
                                    {openSubMenu === 'same-name-certificate' ? <Minus className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                                </div>
                           </CollapsibleTrigger>
                           <CollapsibleContent className="submenu-content">
                                <Link href="/same-name-certificate">একই নামের সনদের জন্য আবেদন করুন</Link>
                                <Link href="#">একই নামের সনদের পূর্নমূদ্রনের জন্য আবেদন করুন</Link>
                                <Link href="#">একই নামের সনদের সংশোধনের জন্য আবেদন করুন</Link>
                                <Link href="#">একই নামের সনদের আবেদনসমূহ</Link>
                                <Link href="#">একই নামের সনদ পূর্নমুদ্রনের আবেদনসমূহ</Link>
                                <Link href="#">একই নামের সনদের সংশোধনের আবেদনসমূহ</Link>
                           </CollapsibleContent>
                        </Collapsible>

                    </CollapsibleContent>
                </Collapsible>

                <Collapsible open={openMenu === 'register'} onOpenChange={() => handleMenuToggle('register')} className="w-full collapsible-container">
                    <CollapsibleTrigger className="w-full sidebar-menu-trigger">
                        <div className="sidebar-header">
                            <h2 className="menu-title">
                                <UserPlus />
                                <span>রেজিষ্ট্রার</span>
                            </h2>
                             {openMenu === 'register' ? <Minus className={`chevron-icon`} /> : <ChevronDown className={`chevron-icon`} /> }
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="sidebar-menu">
                        <Link href="#"><span>নতুন নিবন্ধন</span></Link>
                        <Link href="#"><span>নিবন্ধন তালিকা</span></Link>
                    </CollapsibleContent>
                </Collapsible>
                
                 <Collapsible open={openMenu === 'reports'} onOpenChange={() => handleMenuToggle('reports')} className="w-full collapsible-container">
                    <CollapsibleTrigger className="w-full sidebar-menu-trigger">
                        <div className="sidebar-header">
                            <h2 className="menu-title">
                                <FileText />
                                <span>প্রতিবেদন</span>
                            </h2>
                           {openMenu === 'reports' ? <Minus className={`chevron-icon`} /> : <ChevronDown className={`chevron-icon`} /> }
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="sidebar-menu">
                        <Link href="#"><span>দৈনিক প্রতিবেদন</span></Link>
                        <Link href="#"><span>মাসিক প্রতিবেদন</span></Link>
                    </CollapsibleContent>
                </Collapsible>
                
                 <Collapsible open={openMenu === 'settings'} onOpenChange={() => handleMenuToggle('settings')} className="w-full collapsible-container">
                    <CollapsibleTrigger className="w-full sidebar-menu-trigger">
                        <div className="sidebar-header">
                            <h2 className="menu-title">
                                <Settings />
                                <span>সেটিংস</span>
                            </h2>
                            {openMenu === 'settings' ? <Minus className={`chevron-icon`} /> : <ChevronDown className={`chevron-icon`} /> }
                        </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="sidebar-menu">
                       <Link href="/dashboard/settings"><span>প্রোফাইল</span></Link>
                       <Link href="/dashboard/settings"><span>পাসওয়ার্ড পরিবর্তন</span></Link>
                    </CollapsibleContent>
                </Collapsible>

                <Link href="/banupcis" className="sidebar-link">
                  <LogOut />
                  <span>লগআউট</span>
                </Link>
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
