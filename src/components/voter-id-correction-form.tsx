
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useRef, useEffect } from "react";
import { Send, Loader2, User, Upload } from "lucide-react";
import Image from "next/image";

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { VoterIdCorrectionSchema } from "@/lib/schema";
import { divisions } from "@/lib/address-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "./ui/textarea";

type FormValues = z.infer<typeof VoterIdCorrectionSchema>;

interface VoterIdCorrectionFormProps {
  onSubmit: (data: FormValues) => Promise<void>;
}

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="font-headline text-xl font-semibold text-primary">{title}</h2>
);

const AddressFields = ({
  form,
  fieldName,
}: {
  form: any;
  fieldName: "current_address";
}) => {
  const selectedDivision = form.watch(`${fieldName}.division`);
  const selectedDistrict = form.watch(`${fieldName}.district`);
  const selectedUpazila = form.watch(`${fieldName}.upazila`);

  const districts = divisions.find(d => d.name_en === selectedDivision)?.districts || [];
  const upazilas = districts.find(d => d.name_en === selectedDistrict)?.upazilas || [];
  const unions = upazilas.find(u => u.name_en === selectedUpazila)?.unions || [];
  
  useEffect(() => {
    if(selectedDivision) form.setValue(`${fieldName}.district`, '', { shouldValidate: false });
    if(selectedDivision) form.setValue(`${fieldName}.upazila`, '', { shouldValidate: false });
    if(selectedDivision) form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
  }, [selectedDivision, fieldName, form]);

  useEffect(() => {
    if(selectedDistrict) form.setValue(`${fieldName}.upazila`, '', { shouldValidate: false });
    if(selectedDistrict) form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
  }, [selectedDistrict, fieldName, form]);

  useEffect(() => {
    if(selectedUpazila) form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
  }, [selectedUpazila, fieldName, form]);

  return (
  <>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
       <FormField
        control={form.control}
        name={`${fieldName}.country`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>দেশ / Country</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="দেশ নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                    <SelectItem value="Bangladesh">বাংলাদেশ / Bangladesh</SelectItem>
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name={`${fieldName}.division`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>বিভাগ / Division</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="বিভাগ নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                    {divisions.map(division => (
                      <SelectItem key={division.name_en} value={division.name_en}>{division.name_bn} / {division.name_en}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <FormField
        control={form.control}
        name={`${fieldName}.district`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>জেলা / District</FormLabel>
            <Select onValueChange={field.onChange} value={field.value} disabled={!selectedDivision}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="জেলা নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                    {districts.map(district => (
                      <SelectItem key={district.name_en} value={district.name_en}>{district.name_bn} / {district.name_en}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name={`${fieldName}.upazila`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>উপজেলা / Upazila</FormLabel>
            <Select onValueChange={field.onChange} value={field.value} disabled={!selectedDistrict}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="উপজেলা নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                     {upazilas.map(upazila => (
                      <SelectItem key={upazila.name_en} value={upazila.name_en}>{upazila.name_bn} / {upazila.name_en}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
       <FormField
        control={form.control}
        name={`${fieldName}.union`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>ইউনিয়ন / Union</FormLabel>
             <Select onValueChange={field.onChange} value={field.value} disabled={!selectedUpazila}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="ইউনিয়ন নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                     {unions.map(union => (
                      <SelectItem key={union.name_en} value={union.name_en}>{union.name_bn} / {union.name_en}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={form.control}
        name={`${fieldName}.ward`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>ওয়ার্ড নম্বর / Ward No.</FormLabel>
             <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                    <SelectTrigger><SelectValue placeholder="ওয়ার্ড নির্বাচন করুন" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                    {[...Array(9)].map((_, i) => {
                      const wardNumber = (i + 1).toString().padStart(2, '0');
                      return (
                        <SelectItem key={wardNumber} value={wardNumber}>{wardNumber}</SelectItem>
                      );
                    })}
                </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
       <FormField
        control={form.control}
        name={`${fieldName}.post_office`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>পোষ্ট অফিস (বাংলায়)</FormLabel>
            <FormControl>
              <Input placeholder="পোষ্ট অফিসের নাম" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
        <FormField
        control={form.control}
        name={`${fieldName}.post_office_en`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Post Office (in English)</FormLabel>
            <FormControl>
              <Input placeholder="Post office name" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
        control={form.control}
        name={`${fieldName}.village`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>গ্রাম (বাংলায়)</FormLabel>
            <FormControl>
              <Input placeholder="গ্রামের নাম" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={form.control}
        name={`${fieldName}.village_en`}
        render={({ field }) => (
          <FormItem>
            <FormLabel>Village (in English)</FormLabel>
            <FormControl>
              <Input placeholder="Village name" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  </>
)};


export default function VoterIdCorrectionForm({ onSubmit }: VoterIdCorrectionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(VoterIdCorrectionSchema),
    defaultValues: {
      photo: "",
      name_bn: "",
      name_en: "",
      father_name_bn: "",
      father_name_en: "",
      mother_name_bn: "",
      mother_name_en: "",
      dob: "",
      current_voter_id: "",
      correction_details: "",
      applicant_phone: "",
      current_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      signature: "",
      date: new Date().toISOString().split("T")[0],
      declaration: false,
    },
  });
  
  const handleFormSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    await onSubmit(values);
    setIsSubmitting(false);
  };
  
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        setPhotoPreview(dataUri);
        form.setValue("photo", dataUri, { shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
  };


  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        <div className="space-y-4 rounded-lg border p-6">
          <SectionTitle title="আবেদনকারীর তথ্য" />
          <FormField
            control={form.control}
            name="photo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>আবেদনকারীর ছবি</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-4">
                    <div className="relative h-24 w-24 rounded-md border bg-muted">
                      {photoPreview ? (
                        <Image src={photoPreview} alt="Photo preview" layout="fill" objectFit="cover" className="rounded-md" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <Button type="button" variant="outline" onClick={() => photoInputRef.current?.click()}>
                      <Upload className="mr-2 h-4 w-4" />
                      ছবি আপলোড করুন
                    </Button>
                    <Input 
                      type="file" 
                      className="hidden" 
                      ref={photoInputRef}
                      onChange={handlePhotoChange}
                      accept="image/png, image/jpeg, image/jpg" 
                    />
                  </div>
                </FormControl>
                <FormDescription>পাসপোর্ট সাইজের রঙিন ছবি আপলোড করুন।</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              control={form.control}
              name="name_bn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আবেদনকারীর নাম (বাংলায়)</FormLabel>
                  <FormControl>
                    <Input placeholder="আবেদনকারীর সম্পূর্ণ নাম বাংলায় লিখুন" {...field} />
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
                  <FormLabel>Applicant's Name (in English)</FormLabel>
                  <FormControl>
                    <Input placeholder="Applicant's full name in English" {...field} />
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
            name="dob"
            render={({ field }) => (
              <FormItem>
                <FormLabel>জন্ম তারিখ</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="বর্তমান ঠিকানা" />
            <AddressFields form={form} fieldName="current_address" />
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="সংশোধনের বিবরণ" />
            <FormField
                control={form.control}
                name="current_voter_id"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>বর্তমান ভোটার আইডি নম্বর</FormLabel>
                    <FormControl>
                      <Input placeholder="আপনার বর্তমান ভোটার আইডি নম্বর লিখুন" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <FormField
                control={form.control}
                name="correction_details"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>কি সংশোধন করতে চান তার বিবরণ</FormLabel>
                    <FormControl>
                      <Textarea placeholder="বিস্তারিত লিখুন..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
        </div>

        <FormField
          control={form.control}
          name="declaration"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow-sm">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>প্রত্যয়ন</FormLabel>
                 <FormDescription>
                  আমি সজ্ঞানে ঘোষণা করিতেছি যে, উপরে বর্ণিত যাবতীয় তথ্য সঠিক। প্রদত্ত কোনো তথ্য ভুল বা মিথ্যা প্রমাণিত হলে আমি আইনত দায়ী থাকব।
                </FormDescription>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
         <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
           <FormField
            control={form.control}
            name="signature"
            render={({ field }) => (
              <FormItem>
                <FormLabel>আবেদনকারীর স্বাক্ষর</FormLabel>
                <FormControl>
                  <Input placeholder="এখানে আপনার নাম টাইপ করুন" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
           <FormField
            control={form.control}
            name="applicant_phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>আবেদনকারীর মোবাইল নম্বর</FormLabel>
                <FormControl>
                  <Input placeholder="মোবাইল নম্বর" maxLength={11} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
         <FormField
            control={form.control}
            name="date"
            render={({ field }) => (
              <FormItem>
                <FormLabel>তারিখ</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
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
