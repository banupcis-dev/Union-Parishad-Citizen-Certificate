
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, UserCheck, Milestone, FileBadge, FileHeart, BadgeHelp, HeartHandshake, UserX, Accessibility, HeartPulse, Copy, Briefcase } from "lucide-react";

interface HomePageOptionsProps {
  onStartApplication: (type: "warish" | "unmarried" | "character" | "nationality" | "inheritance" | "landless" | "remarriage" | "married" | "widow" | "disability" | "medical" | "single-married" | "same-name" | "trade-license" | "family") => void;
}

const certificateOptions = [
    { type: "warish", icon: Users, title: "ওয়ারিশ সনদ", description: "উত্তরাধিকার সনদের জন্য এখানে আবেদন করুন।" },
    { type: "family", icon: Users, title: "পারিবারিক সনদ", description: "পারিবারিক সনদের জন্য এখানে আবেদন করুন।" },
    { type: "unmarried", icon: FileText, title: "অবিবাহিত সনদ", description: "অবিবাহিত olduğunu প্রমাণ করতে এখানে আবেদন করুন।" },
    { type: "character", icon: UserCheck, title: "চারিত্রিক সনদ", description: "চারিত্রিক সনদপত্রের জন্য এখানে আবেদন করুন।" },
    { type: "nationality", icon: Milestone, title: "নাগরিকত্ব সনদ", description: "নাগরিকত্ব সনদপত্রের জন্য এখানে আবেদন করুন।" },
    { type: "inheritance", icon: FileBadge, title: "উত্তরাধিকার সনদ", description: "উত্তরাধিকার দাবির জন্য এখানে আবেদন করুন।" },
    { type: "landless", icon: FileHeart, title: "ভূমিহীন সনদ", description: "ভূমিহীন হিসেবে নিবন্ধনের জন্য এখানে আবেদন করুন।" },
    { type: "remarriage", icon: BadgeHelp, title: "পুনঃবিবাহ না হওয়া সনদ", description: "পুনরায় বিবাহ না করার সনদপত্রের জন্য আবেদন করুন।" },
    { type: "married", icon: HeartHandshake, title: "বিবাহিত সনদ", description: "বিবাহিত সনদপত্রের জন্য এখানে আবেদন করুন।" },
    { type: "widow", icon: UserX, title: "বিধবা সনদ", description: "বিধবা সনদের জন্য এখানে আবেদন করুন।" },
    { type: "disability", icon: Accessibility, title: "প্রতিবন্ধী সনদ", description: "প্রতিবন্ধী সনদের জন্য এখানে আবেদন করুন।" },
    { type: "medical", icon: HeartPulse, title: "বিনামূল্যে চিকিৎসা", description: "বিনামূল্যে চিকিৎসা সহায়তার জন্য আবেদন করুন।" },
    { type: "single-married", icon: UserCheck, title: "একমাত্র বিবাহিত স্ত্রী/স্বামী সনদ", description: "একমাত্র স্ত্রী বা স্বামী প্রমাণের জন্য আবেদন করুন।" },
    { type: "same-name", icon: Copy, title: "একই নামের সনদ", description: "ভিন্ন নামে পরিচিত একই ব্যক্তির সনদপত্রের জন্য আবেদন করুন।" },
    { type: "trade-license", icon: Briefcase, title: "ট্রেড লাইসেন্স", description: "ব্যবসার জন্য ট্রেড লাইসেন্স আবেদন করুন।" },
];


export default function HomePageOptions({ onStartApplication }: HomePageOptionsProps) {
  return (
    <div className="p-4">
      <div className="text-center mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">সার্টিফিকেট সেবাসমূহ</h1>
        <p className="text-muted-foreground mt-2">আপনার প্রয়োজনীয় সেবাটি নির্বাচন করুন</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {certificateOptions.map(cert => (
            <Card key={cert.type} className="flex flex-col justify-between hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex justify-center mb-4">
                    <cert.icon className="w-12 h-12 text-primary" />
                </div>
                <CardTitle className="text-center font-headline text-2xl">{cert.title}</CardTitle>
                <CardDescription className="text-center min-h-[40px]">
                {cert.description}
                </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
                <Button onClick={() => onStartApplication(cert.type as any)}>আবেদন করুন</Button>
            </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
