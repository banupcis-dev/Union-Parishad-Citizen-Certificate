
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Upload, User as UserIcon } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const settingsSchema = z.object({
  userName: z.string().min(1, "ব্যবহারকারীর নাম আবশ্যক"),
  userRole: z.string().min(1, "পদবী আবশ্যক"),
  photo: z.string().optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).refine((data) => {
  if (data.newPassword && data.newPassword !== data.confirmPassword) {
    return false;
  }
  return true;
}, {
  message: "নতুন পাসওয়ার্ড এবং পুনরায় নতুন পাসওয়ার্ড মিলছে না।",
  path: ["confirmPassword"],
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const { toast } = useToast();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      userName: "ইউপি প্রশাসনিক কর্মকর্তা",
      userRole: "ঘারমোড়া ইউনিয়ন পরিষদ",
      photo: "https://github.com/shadcn.png",
    },
  });

  useEffect(() => {
    const storedUserInfo = localStorage.getItem("userInfo");
    if (storedUserInfo) {
      const userInfo = JSON.parse(storedUserInfo);
      reset(userInfo);
      if (userInfo.photo) {
        setPhotoPreview(userInfo.photo);
      }
    }
  }, [reset]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setPhotoPreview(dataUri);
        setValue("photo", dataUri, { shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const onProfileSubmit = (data: SettingsFormValues) => {
    try {
        const userInfoToSave = {
            userName: data.userName,
            userRole: data.userRole,
            photo: data.photo,
        };
        localStorage.setItem('userInfo', JSON.stringify(userInfoToSave));
        toast({
            title: "সফল হয়েছে!",
            description: "আপনার প্রোফাইলের তথ্য সফলভাবে হালনাগাদ করা হয়েছে।",
        });
    } catch (error) {
         toast({
            variant: "destructive",
            title: "একটি সমস্যা হয়েছে",
            description: "তথ্য সংরক্ষণ করা সম্ভব হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
        });
    }
  };

  const onPasswordSubmit = (data: SettingsFormValues) => {
    console.log("Password change requested:", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
    });
    toast({
      title: "সফল হয়েছে!",
      description: "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।",
    });
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>প্রোফাইল সেটিংস</CardTitle>
            <CardDescription>
              আপনার প্রোফাইলের তথ্য এবং ছবি এখানে পরিবর্তন করুন।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onProfileSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label>প্রোফাইল ছবি</Label>
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={photoPreview || "https://github.com/shadcn.png"} alt="Profile Photo" />
                    <AvatarFallback>
                      <UserIcon className="h-10 w-10" />
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => photoInputRef.current?.click()}
                  >
                    <Upload className="mr-2 h-4 w-4" />
                    ছবি পরিবর্তন করুন
                  </Button>
                  <Input
                    type="file"
                    className="hidden"
                    ref={photoInputRef}
                    onChange={handlePhotoChange}
                    accept="image/png, image/jpeg, image/jpg"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="userName">ব্যবহারকারীর নাম</Label>
                <Input
                  id="userName"
                  {...register("userName")}
                />
                {errors.userName && <p className="text-sm text-destructive">{errors.userName.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="userRole">পদবী</Label>
                <Input
                  id="userRole"
                  {...register("userRole")}
                />
                 {errors.userRole && <p className="text-sm text-destructive">{errors.userRole.message}</p>}
              </div>

              <div className="flex justify-end">
                <Button type="submit">প্রোফাইল সংরক্ষণ করুন</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>পাসওয়ার্ড পরিবর্তন করুন</CardTitle>
            <CardDescription>
              নিরাপত্তার জন্য একটি শক্তিশালী পাসওয়ার্ড ব্যবহার করুন।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onPasswordSubmit)} className="space-y-6">
               <div className="space-y-2">
                <Label htmlFor="currentPassword">বর্তমান পাসওয়ার্ড</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  {...register("currentPassword")}
                />
                {errors.currentPassword && <p className="text-sm text-destructive">{errors.currentPassword.message}</p>}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="newPassword">নতুন পাসওয়ার্ড</Label>
                <Input
                  id="newPassword"
                  type="password"
                  {...register("newPassword")}
                />
                {errors.newPassword && <p className="text-sm text-destructive">{errors.newPassword.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">পুনরায় নতুন পাসওয়ার্ড</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword")}
                />
                {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
              </div>
              
              <div className="flex justify-end">
                <Button type="submit">পাসওয়ার্ড পরিবর্তন করুন</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

