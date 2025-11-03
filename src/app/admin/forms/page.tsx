
"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, UserCheck, Milestone, FileBadge, FileHeart, BadgeHelp, HeartHandshake, UserX, Accessibility, HeartPulse, Copy, Briefcase } from "lucide-react";

const certificateOptions = [
    { type: "family", icon: Users, title: "পারিবারিক সনদ", href: "/?form=family" },
    { type: "unmarried", icon: FileText, title: "অবিবাহিত সনদ", href: "/?form=unmarried" },
    { type: "character", icon: UserCheck, title: "চারিত্রিক সনদ", href: "/?form=character" },
    { type: "nationality", icon: Milestone, title: "নাগরিকত্ব সনদ", href: "/?form=nationality" },
    { type: "inheritance", icon: FileBadge, title: "উত্তরাধিকার সনদ", href: "/?form=inheritance" },
    { type: "landless", icon: FileHeart, title: "ভূমিহীন সনদ", href: "/?form=landless" },
    { type: "remarriage", icon: BadgeHelp, title: "পুনঃবিবাহ না হওয়া সনদ", href: "/?form=remarriage" },
    { type: "married", icon: HeartHandshake, title: "বিবাহিত সনদ", href: "/?form=married" },
    { type: "widow", icon: UserX, title: "বিধবা সনদ", href: "/?form=widow" },
    { type: "disability", icon: Accessibility, title: "প্রতিবন্ধী সনদ", href: "/?form=disability" },
    { type: "medical", icon: HeartPulse, title: "বিনামূল্যে চিকিৎসা", href: "/?form=medical" },
    { type: "single-married", icon: UserCheck, title: "একমাত্র বিবাহিত স্ত্রী/স্বামী", href: "/?form=single-married" },
    { type: "same-name", icon: Copy, title: "একই নামের সনদ", href: "/?form=same-name" },
    { type: "trade-license", icon: Briefcase, title: "ট্রেড লাইসেন্স", href: "/?form=trade-license" },
];

export default function AllFormsPage() {
  return (
    <div className="container mx-auto py-10">
      <div className="text-center mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">সকল আবেদন ফরম</h1>
        <p className="text-muted-foreground mt-2">যেকোনো আবেদনপত্র তৈরির প্রক্রিয়া শুরু করুন।</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {certificateOptions.map((form) => (
          <Card key={form.type} className="flex flex-col items-center justify-center text-center p-4 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-center mb-3">
                <form.icon className="w-12 h-12 text-primary" />
              </div>
              <CardTitle className="font-headline text-xl">{form.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <Link href={form.href}>ফরম খুলুন</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
