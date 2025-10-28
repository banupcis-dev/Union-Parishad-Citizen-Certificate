
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Users, UserCheck } from "lucide-react";

interface HomePageOptionsProps {
  onStartApplication: (type: "warish" | "unmarried" | "character") => void;
}

export default function HomePageOptions({ onStartApplication }: HomePageOptionsProps) {
  return (
    <div className="p-4">
      <div className="text-center mb-10">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">সার্টিফিকেট সেবাসমূহ</h1>
        <p className="text-muted-foreground mt-2">আপনার প্রয়োজনীয় সেবাটি নির্বাচন করুন</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-center font-headline text-2xl">ওয়ারিশ সনদ</CardTitle>
            <CardDescription className="text-center">
              উত্তরাধিকার সনদের জন্য এখানে আবেদন করুন।
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => onStartApplication("warish")}>আবেদন করুন</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow">
          <CardHeader>
             <div className="flex justify-center mb-4">
                <FileText className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-center font-headline text-2xl">অবিবাহিত সনদ</CardTitle>
            <CardDescription className="text-center">
              অবিবাহিত olduğunu প্রমাণ করতে এখানে আবেদন করুন।
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => onStartApplication("unmarried")}>আবেদন করুন</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between hover:shadow-lg transition-shadow">
          <CardHeader>
             <div className="flex justify-center mb-4">
                <UserCheck className="w-12 h-12 text-primary" />
            </div>
            <CardTitle className="text-center font-headline text-2xl">চারিত্রিক সনদ</CardTitle>
            <CardDescription className="text-center">
              চারিত্রিক সনদপত্রের জন্য এখানে আবেদন করুন।
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => onStartApplication("character")}>আবেদন করুন</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
