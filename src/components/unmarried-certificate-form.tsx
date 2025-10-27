"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, Loader2 } from "lucide-react";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const UnmarriedCertificateSchema = z.object({
  name_bn: z.string().min(1, "নাম (বাংলায়) আবশ্যক"),
  name_en: z.string().min(1, "Name (in English) is required"),
  father_name_bn: z.string().min(1, "পিতার নাম (বাংলায়) আবশ্যক"),
  father_name_en: z.string().min(1, "Father's Name (in English) is required"),
  mother_name_bn: z.string().min(1, "মাতার নাম (বাংলায়) আবশ্যক"),
  mother_name_en: z.string().min(1, "Mother's Name (in English) is required"),
  nid: z.string().length(17, "জন্ম নিবন্ধন নম্বর অবশ্যই ১৭ ডিজিটের হতে হবে"),
  address: z.string().min(1, "ঠিকানা আবশ্যক"),
  declaration: z.literal(true, {
    errorMap: () => ({ message: "আপনাকে অবশ্যই ঘোষণা করতে হবে যে আপনি অবিবাহিত।" }),
  }),
});

type FormValues = z.infer<typeof UnmarriedCertificateSchema>;

interface UnmarriedCertificateFormProps {
  onSubmit: (data: FormValues) => Promise<void>;
}

export default function UnmarriedCertificateForm({ onSubmit }: UnmarriedCertificateFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(UnmarriedCertificateSchema),
    defaultValues: {
      declaration: false,
    },
  });

  const handleFormSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    await onSubmit(values);
    setIsSubmitting(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="name_bn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>আপনার নাম (বাংলায়)</FormLabel>
                <FormControl>
                  <Input placeholder="আপনার সম্পূর্ণ নাম বাংলায় লিখুন" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="name_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Name (in English)</FormLabel>
                <FormControl>
                  <Input placeholder="Your full name in English" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="father_name_bn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>পিতার নাম (বাংলায়)</FormLabel>
                <FormControl>
                  <Input placeholder="আপনার পিতার নাম" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="father_name_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Father's Name (in English)</FormLabel>
                <FormControl>
                  <Input placeholder="Your father's name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField
            control={form.control}
            name="mother_name_bn"
            render={({ field }) => (
              <FormItem>
                <FormLabel>মাতার নাম (বাংলায়)</FormLabel>
                <FormControl>
                  <Input placeholder="আপনার মাতার নাম" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mother_name_en"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mother's Name (in English)</FormLabel>
                <FormControl>
                  <Input placeholder="Your mother's name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="nid"
          render={({ field }) => (
            <FormItem>
              <FormLabel>১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel>
              <FormControl>
                <Input placeholder="আপনার জন্ম নিবন্ধন নম্বর" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>স্থায়ী ঠিকানা</FormLabel>
              <FormControl>
                <Input placeholder="আপনার সম্পূর্ণ ঠিকানা লিখুন" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="declaration"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>আমি ঘোষণা করছি যে আমি অবিবাহিত।</FormLabel>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                জমা হচ্ছে...
              </>
            ) : (
              <>
                আবেদন জমা দিন
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
