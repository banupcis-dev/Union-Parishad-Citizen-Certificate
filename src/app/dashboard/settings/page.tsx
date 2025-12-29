
"use client";

import { useState, useRef } from "react";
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

const settingsSchema = z.object({
  userName: z.string().min(1, "ব্যবহারকারীর নাম আবশ্যক"),
  userRole: z.string().min(1, "পদবী আবশ্যক"),
  photo: z.string().optional(),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const { toast } = useToast();
  const [photoPreview, setPhotoPreview] = useState<string | null>("https://github.com/shadcn.png");
  const photoInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      userName: "ইউপি প্রশাসনিক কর্মকর্তা",
      userRole: "ঘারমোড়া ইউনিয়ন পরিষদ",
      photo: "https://github.com/shadcn.png",
    },
  });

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

  const onSubmit = (data: SettingsFormValues) => {
    console.log("Settings updated:", data);
    toast({
      title: "সফল হয়েছে!",
      description: "আপনার প্রোফাইলের তথ্য সফলভাবে হালনাগাদ করা হয়েছে।",
    });
  };

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>ব্যবহারকারী সেটিংস</CardTitle>
            <CardDescription>
              আপনার প্রোফাইলের তথ্য এবং ছবি এখানে পরিবর্তন করুন।
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label>প্রোফাইল ছবি</Label>
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={photoPreview || ""} alt="Profile Photo" />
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
                <Button type="submit">পরিবর্তন সংরক্ষণ করুন</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
