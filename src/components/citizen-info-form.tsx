
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useRef, useEffect } from "react";
import { Send, Loader2, User, Upload, Copy } from "lucide-react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CitizenInfoSchema } from "@/lib/schema";
import { useToast } from "@/hooks/use-toast";
import { divisions } from "@/lib/address-data";
import { Separator } from "./ui/separator";
import { Checkbox } from "./ui/checkbox";

type FormValues = z.infer<typeof CitizenInfoSchema>;

interface CitizenInfoFormProps {
  onSubmit: (data: FormValues) => Promise<void>;
  isSubmitting: boolean;
}

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="font-headline text-xl font-semibold text-primary">{title}</h2>
);

const AddressFields = ({ form, fieldName }: { form: any; fieldName: "birth_address" | "permanent_address" | "current_address" }) => {
  const selectedDivision = form.watch(`${fieldName}.division`);
  const selectedDistrict = form.watch(`${fieldName}.district`);
  const selectedUpazila = form.watch(`${fieldName}.upazila`);

  const districts = divisions.find(d => d.name_en === selectedDivision)?.districts || [];
  const upazilas = districts.find(d => d.name_en === selectedDistrict)?.upazilas || [];
  const unions = upazilas.find(u => u.name_en === selectedUpazila)?.unions || [];
  
  useEffect(() => {
    form.setValue(`${fieldName}.district`, '', { shouldValidate: false });
    form.setValue(`${fieldName}.upazila`, '', { shouldValidate: false });
    form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
  }, [selectedDivision, fieldName, form]);

  useEffect(() => {
    form.setValue(`${fieldName}.upazila`, '', { shouldValidate: false });
    form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
  }, [selectedDistrict, fieldName, form]);
  
  useEffect(() => {
    form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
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
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormField
          control={form.control}
          name={`${fieldName}.house_name`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>বাড়ীর নাম (বাংলায়)</FormLabel>
              <FormControl>
                <Input placeholder="বাড়ীর নাম" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name={`${fieldName}.house_name_en`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>House Name (in English)</FormLabel>
              <FormControl>
                <Input placeholder="House name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
       <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
         <FormField
          control={form.control}
          name={`${fieldName}.holding_no`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>হোল্ডিং নম্বর (বাংলায়)</FormLabel>
              <FormControl>
                <Input placeholder="হোল্ডিং নম্বর" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name={`${fieldName}.holding_no_en`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Holding No. (in English)</FormLabel>
              <FormControl>
                <Input placeholder="Holding no." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </>
  )
};

export default function CitizenInfoForm({ onSubmit, isSubmitting }: CitizenInfoFormProps) {
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(CitizenInfoSchema),
    defaultValues: {
      photo: "",
      border_style: '1',
      name_bn: "",
      name_en: "",
      dob: "",
      profession: "",
      education: "",
      nid: "",
      resident_type: "",
      nationality_bn: "বাংলাদেশী",
      nationality_en: "Bangladeshi",
      birth_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      father_name_bn: "",
      father_name_en: "",
      father_nationality: "বাংলাদেশী",
      mother_name_bn: "",
      mother_name_en: "",
      mother_nationality: "বাংলাদেশী",
      is_permanent_same_as_birth: false,
      permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_current_same_as_permanent: false,
      current_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      declaration: false,
      applicant_signature_name: "",
      date: new Date().toISOString().split("T")[0],
    },
  });
  
  const watchBirthAddress = form.watch("birth_address");
  const watchPermanentAddress = form.watch("permanent_address");
  const watchIsPermanentSame = form.watch("is_permanent_same_as_birth");
  const watchIsCurrentSame = form.watch("is_current_same_as_permanent");


  useEffect(() => {
    if (watchIsPermanentSame) {
      form.setValue("permanent_address", watchBirthAddress, { shouldValidate: true });
    }
  }, [watchIsPermanentSame, watchBirthAddress, form]);

  useEffect(() => {
    if (watchIsCurrentSame) {
      form.setValue("current_address", watchPermanentAddress, { shouldValidate: true });
    }
  }, [watchIsCurrentSame, watchPermanentAddress, form]);


  const handleFormSubmit = async (values: FormValues) => {
    await onSubmit(values);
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

  const handleCopy = () => {
    const values = form.getValues();
    const formattedData = JSON.stringify(values, null, 2);
    navigator.clipboard.writeText(formattedData).then(() => {
      toast({
        title: "সফল!",
        description: "ফরমের তথ্য ক্লিপবোর্ডে কপি করা হয়েছে।",
      });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        variant: "destructive",
        title: "ব্যর্থ!",
        description: "কপি করতে সমস্যা হয়েছে।",
      });
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        <div className="space-y-4 rounded-lg border p-6">
          <SectionTitle title="নাগরিকের পরিচিতি" />
          <FormField
            control={form.control}
            name="photo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>নাগরিকের ছবি</FormLabel>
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
                  <FormLabel>নাম (বাংলায়)</FormLabel>
                  <FormControl>
                    <Input placeholder="সম্পূর্ণ নাম বাংলায় লিখুন" {...field} />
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
                  <FormLabel>Name (in English)</FormLabel>
                  <FormControl>
                    <Input placeholder="Full name in English" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                control={form.control}
                name="nid"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel>
                    <FormControl>
                      <Input placeholder="জন্ম নিবন্ধন নম্বর লিখুন" maxLength={17} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
             <FormField
              control={form.control}
              name="resident_type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>বাসিন্দা</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="বাসিন্দা নির্বাচন করুন" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="স্থায়ী">স্থায়ী</SelectItem>
                      <SelectItem value="অস্থায়ী">অস্থায়ী</SelectItem>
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
              name="nationality_bn"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>জাতীয়তা (বাংলায়)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nationality_en"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nationality (in English)</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
               <FormField
                control={form.control}
                name="profession"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>পেশা</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="পেশা নির্বাচন করুন" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="ছাত্র / ছাত্রী">ছাত্র / ছাত্রী</SelectItem>
                            <SelectItem value="শিক্ষক">শিক্ষক</SelectItem>
                            <SelectItem value="ডাক্তার">ডাক্তার</SelectItem>
                            <SelectItem value="প্রকৌশলী">প্রকৌশলী</SelectItem>
                            <SelectItem value="আইনজীবী">আইনজীবী</SelectItem>
                            <SelectItem value="সাংবাদিক">সাংবাদিক</SelectItem>
                            <SelectItem value="চালক">চালক</SelectItem>
                            <SelectItem value="গৃহিণী">গৃহিণী</SelectItem>
                            <SelectItem value="কৃষক">কৃষক</SelectItem>
                            <SelectItem value="ব্যবসা">ব্যবসা</SelectItem>
                            <SelectItem value="চাকুরীজীবী">চাকুরীজীবী</SelectItem>
                            <SelectItem value="দিনমজুর">দিনমজুর</SelectItem>
                            <SelectItem value="প্রবাসী">প্রবাসী</SelectItem>
                            <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                        </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="education"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>শিক্ষাগত যোগ্যতা</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                          <SelectTrigger>
                          <SelectValue placeholder="শিক্ষাগত যোগ্যতা নির্বাচন করুন" />
                          </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                          <SelectItem value="নিরক্ষর">নিরক্ষর</SelectItem>
                          <SelectItem value="স্বাক্ষরজ্ঞান সম্পন্ন">স্বাক্ষরজ্ঞান সম্পন্ন</SelectItem>
                          <SelectItem value="প্রাথমিক">প্রাথমিক</SelectItem>
                          <SelectItem value="মাধ্যমিক">মাধ্যমিক</SelectItem>
                          <SelectItem value="উচ্চ মাধ্যমিক">উচ্চ মাধ্যমিক</SelectItem>
                          <SelectItem value="স্নাতক">স্নাতক</SelectItem>
                          <SelectItem value="স্নাতকোত্তর">স্নাতকোত্তর</SelectItem>
                          <SelectItem value="ডক্টরেট">ডক্টরেট</SelectItem>
                          <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
          </div>
        </div>
        
        <div className="space-y-4 rounded-lg border p-6">
          <SectionTitle title="জন্ম স্থানের ঠিকানা" />
          <AddressFields form={form} fieldName="birth_address" />
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="পিতা, মাতা ও স্বামী/স্ত্রীর তথ্য" />
            <div className="space-y-2">
                <FormLabel>পিতার তথ্য</FormLabel>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="father_nid" render={({ field }) => (<FormItem><FormLabel>জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)</FormLabel><FormControl><Input placeholder="১৭ ডিজিটের নম্বর" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="father_dob" render={({ field }) => (<FormItem><FormLabel>জন্ম তারিখ (ঐচ্ছিক)</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="father_name_bn" render={({ field }) => (<FormItem><FormLabel>নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="পিতার নাম বাংলায়" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="father_name_en" render={({ field }) => (<FormItem><FormLabel>Name (in English)</FormLabel><FormControl><Input placeholder="Father's name in English" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <FormField control={form.control} name="father_nationality" render={({ field }) => (<FormItem><FormLabel>জাতীয়তা</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
            <Separator className="my-6" />
            <div className="space-y-2">
                <FormLabel>মাতার তথ্য</FormLabel>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="mother_nid" render={({ field }) => (<FormItem><FormLabel>জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)</FormLabel><FormControl><Input placeholder="১৭ ডিজিটের নম্বর" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="mother_dob" render={({ field }) => (<FormItem><FormLabel>জন্ম তারিখ (ঐচ্ছিক)</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="mother_name_bn" render={({ field }) => (<FormItem><FormLabel>নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="মাতার নাম বাংলায়" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="mother_name_en" render={({ field }) => (<FormItem><FormLabel>Name (in English)</FormLabel><FormControl><Input placeholder="Mother's name in English" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="mother_nationality" render={({ field }) => (<FormItem><FormLabel>জাতীয়তা</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
            <Separator className="my-6" />
            <div className="space-y-2">
                <FormLabel>স্বামী/স্ত্রীর তথ্য (ঐচ্ছিক)</FormLabel>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="spouse_nid" render={({ field }) => (<FormItem><FormLabel>জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="১৭ ডিজিটের নম্বর" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="spouse_dob" render={({ field }) => (<FormItem><FormLabel>জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="spouse_name_bn" render={({ field }) => (<FormItem><FormLabel>নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="স্বামী/স্ত্রীর নাম বাংলায়" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="spouse_name_en" render={({ field }) => (<FormItem><FormLabel>Name (in English)</FormLabel><FormControl><Input placeholder="Spouse's name in English" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                <FormField control={form.control} name="spouse_nationality" render={({ field }) => (<FormItem><FormLabel>জাতীয়তা</FormLabel><FormControl><Input placeholder="যেমন: বাংলাদেশী" {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <div className="flex items-center justify-between">
                <SectionTitle title="স্থায়ী ঠিকানা" />
                <FormField
                    control={form.control}
                    name="is_permanent_same_as_birth"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>জন্ম স্থানের ঠিকানা ও স্থায়ী ঠিকানা একই</FormLabel>
                        </div>
                        </FormItem>
                    )}
                />
            </div>
            {!form.watch('is_permanent_same_as_birth') && <AddressFields form={form} fieldName="permanent_address" />}
        </div>
        
        <div className="space-y-4 rounded-lg border p-6">
             <div className="flex items-center justify-between">
                <SectionTitle title="বর্তমান ঠিকানা" />
                <FormField
                    control={form.control}
                    name="is_current_same_as_permanent"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                            <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                            <FormLabel>স্থায়ী ঠিকানা ও বর্তমান ঠিকানা একই</FormLabel>
                        </div>
                        </FormItem>
                    )}
                />
            </div>
            {!form.watch('is_current_same_as_permanent') && <AddressFields form={form} fieldName="current_address" />}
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
                <FormLabel>আবেদনকারীর প্রত্যয়ন</FormLabel>
                <FormDescription>
                  আমি সজ্ঞানে ঘোষণা করিতেছি যে, উপরে বর্ণিত যাবতীয় তথ্য সঠিক ও নির্ভুল। প্রদত্ত কোনো তথ্য ভুল বা মিথ্যা প্রমাণিত হলে আমি আইনত দায়ী থাকব।
                </FormDescription>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
        
        <div className="space-y-4 rounded-lg border p-6 text-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField control={form.control} name="verifier_name" render={({ field }) => (<FormItem><FormLabel>যাচাইকারীর নাম (ওয়ার্ড মেম্বার)</FormLabel><FormControl><Input placeholder="যাচাইকারী কর্মকর্তার জন্য" disabled {...field} /></FormControl></FormItem>)} />
                <FormField control={form.control} name="applicant_signature_name" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম ও স্বাক্ষর</FormLabel><FormControl><Input placeholder="আপনার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
        </div>


        <div className="flex justify-between gap-4">
          <Button type="button" variant="outline" onClick={handleCopy}>
            <Copy className="mr-2 h-4 w-4" />
            তথ্য কপি করুন
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                জমা হচ্ছে...
              </>
            ) : (
              <>
                ফরম জমা দিন
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
