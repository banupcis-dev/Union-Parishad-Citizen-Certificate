
"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useEffect, useState, useRef } from "react";
import { Send, Loader2, User, Upload, PlusCircle, Trash2, ArrowLeft, ArrowRight } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { HeirCertificateSchema } from "@/lib/schema";
import { divisions } from "@/lib/address-data";
import { AddressInfo } from "@/lib/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Progress } from "./ui/progress";
import { useToast } from "@/hooks/use-toast";

type ApplicationFormValues = z.infer<typeof HeirCertificateSchema>;

interface ApplicationFormProps {
  onSubmit: (data: ApplicationFormValues) => Promise<void>;
  onAddressChange: (address: AddressInfo | null) => void;
}

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="font-headline text-xl font-semibold text-primary">{title}</h2>
);

const AddressFields = ({
  form,
  fieldName,
  onAddressChange,
}: {
  form: any;
  fieldName: "birth_address" | "permanent_address";
  onAddressChange?: (address: AddressInfo | null) => void;
}) => {
  const selectedDivision = form.watch(`${fieldName}.division`);
  const selectedDistrict = form.watch(`${fieldName}.district`);
  const selectedUpazila = form.watch(`${fieldName}.upazila`);
  const selectedUnion = form.watch(`${fieldName}.union`);
  const selectedWard = form.watch(`${fieldName}.ward`);

  const districts = divisions.find(d => d.name_en === selectedDivision)?.districts || [];
  const upazilas = districts.find(d => d.name_en === selectedDistrict)?.upazilas || [];
  const unions = upazilas.find(u => u.name_en === selectedUpazila)?.unions || [];

  useEffect(() => {
    if (fieldName === 'permanent_address' && onAddressChange) {
      const divisionData = divisions.find(d => d.name_en === selectedDivision);
      const districtData = districts.find(d => d.name_en === selectedDistrict);
      const upazilaData = upazilas.find(u => u.name_en === selectedUpazila);
      const unionData = unions.find(u => u.name_en === selectedUnion);

      if (unionData && upazilaData && districtData && divisionData && selectedWard) {
         onAddressChange({
            ward: selectedWard,
            union: unionData.name_en,
            union_bn: unionData.name_bn,
            upazila: upazilaData.name_bn,
            district: districtData.name_bn,
         });
      } else {
        onAddressChange(null);
      }
    }
  }, [selectedDivision, selectedDistrict, selectedUpazila, selectedUnion, selectedWard, fieldName, onAddressChange, districts, upazilas, unions]);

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
                    <SelectItem value="India">ভারত / India</SelectItem>
                    <SelectItem value="Pakistan">পাকিস্তান / Pakistan</SelectItem>
                    <SelectItem value="Nepal">নেপাল / Nepal</SelectItem>
                    <SelectItem value="Bhutan">ভূটান / Bhutan</SelectItem>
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
)};

export default function HeirCertificateForm({ onSubmit, onAddressChange }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(HeirCertificateSchema),
    defaultValues: {
      photo: "",
      name_bn: "",
      name_en: "",
      death_registration_no: "",
      dod: "",
      gender: "",
      father_name_bn: "",
      father_name_en: "",
      father_nationality_bn: "বাংলাদেশী",
      father_nationality_en: "Bangladeshi",
      mother_name_bn: "",
      mother_name_en: "",
      mother_nationality_bn: "বাংলাদেশী",
      mother_nationality_en: "Bangladeshi",
      is_married: false,
      spouse_name_bn: "",
      spouse_name_en: "",
      spouse_nationality: "বাংলাদেশী",
      spouse_nid: "",
      spouse_dob: "",
      birth_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_permanent_same_as_birth: false,
      permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      heirs: [{ serial_no: '১', name: "", name_en: '', nid: '', dob: '', relation: '', relation_en: '', comment: 'জীবিত' }],
      declaration: false,
      applicant_relation: '',
      applicant_nid: '',
      applicant_dob: '',
      applicant_name: '',
      applicant_phone: '',
      applicant_signature_name: '',
      date: new Date().toISOString().split('T')[0],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "heirs",
  });

  const watchBirthAddress = form.watch("birth_address");
  const watchIsPermanentSame = form.watch("is_permanent_same_as_birth");
  const watchIsMarried = form.watch("is_married");

  useEffect(() => {
    if (watchIsPermanentSame) {
      form.setValue("permanent_address", watchBirthAddress, { shouldValidate: true });
    }
  }, [watchIsPermanentSame, watchBirthAddress, form]);
  

  const handleFormSubmit = async (values: ApplicationFormValues) => {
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

  const nextStep = async () => {
    let fieldsToValidate: (keyof ApplicationFormValues | 'birth_address' | 'permanent_address' | 'heirs')[] = [];
    if (step === 1) {
      fieldsToValidate = ['photo', 'applicant_name', 'applicant_phone', 'applicant_nid', 'applicant_dob', 'applicant_relation', 'name_bn', 'name_en', 'death_registration_no', 'dod', 'gender'];
    } else if (step === 2) {
      fieldsToValidate = ['father_name_bn', 'father_name_en', 'mother_name_bn', 'mother_name_en'];
      if(watchIsMarried) {
        fieldsToValidate.push('spouse_name_bn', 'spouse_name_en');
      }
    } else if (step === 3) {
      fieldsToValidate = ['birth_address', 'permanent_address'];
    } else if (step === 4) {
      fieldsToValidate = ['heirs'];
    }
    
    const isValid = await form.trigger(fieldsToValidate as any);

    if (!isValid) {
      toast({
        variant: "destructive",
        title: "কিছু ফিল্ডে ভুল রয়েছে।",
        description: "অনুগ্রহ করে লাল চিহ্নিত ফিল্ডগুলো সঠিক তথ্য দিয়ে পূরণ করুন।",
      });
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };
  
  const handleNationalityChange = (value: string, fieldName: "father_nationality" | "mother_nationality") => {
    const [bn, en] = value.split('/');
    form.setValue(`${fieldName}_bn`, bn, { shouldValidate: true });
    form.setValue(`${fieldName}_en`, en, { shouldValidate: true });
  }

  return (
    <Form {...form}>
      <div className="mb-8">
          <Progress value={(step / 5) * 100} className="w-full" />
          <p className="text-center text-sm text-muted-foreground mt-2">ধাপ {step} / 5</p>
      </div>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        {step === 1 && (
            <>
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
                        <FormField control={form.control} name="applicant_name" render={({ field }) => ( <FormItem><FormLabel>আবেদনকারীর নাম</FormLabel><FormControl><Input placeholder="আবেদনকারীর নাম" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="applicant_phone" render={({ field }) => ( <FormItem><FormLabel>আবেদনকারীর মোবাইল নম্বর</FormLabel><FormControl><Input placeholder="আবেদনকারীর মোবাইল নম্বর" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <FormField control={form.control} name="applicant_nid" render={({ field }) => ( <FormItem><FormLabel>আবেদনকারীর ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                            <FormField control={form.control} name="applicant_dob" render={({ field }) => ( <FormItem><FormLabel>আবেদনকারীর জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        </div>
                        <FormField control={form.control} name="applicant_relation" render={({ field }) => ( <FormItem><FormLabel>মৃত ব্যক্তির সহিত সম্পর্ক</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="সম্পর্ক নির্বাচন করুন" /></SelectTrigger></FormControl><SelectContent><SelectItem value="পিতা">পিতা</SelectItem><SelectItem value="মাতা">মাতা</SelectItem><SelectItem value="স্বামী">স্বামী</SelectItem><SelectItem value="স্ত্রী">স্ত্রী</SelectItem><SelectItem value="পুত্র">পুত্র</SelectItem><SelectItem value="কন্যা">কন্যা</SelectItem><SelectItem value="ভাই">ভাই</SelectItem><SelectItem value="বোন">বোন</SelectItem><SelectItem value="অন্যান্য">অন্যান্য</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                </div>
                
                <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="মৃত ব্যক্তির পরিচিতি" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="name_bn" render={({ field }) => ( <FormItem> <FormLabel>নাম (বাংলায়)</FormLabel> <FormControl> <Input placeholder="মৃত ব্যক্তির সম্পূর্ণ নাম বাংলায়" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                        <FormField control={form.control} name="name_en" render={({ field }) => ( <FormItem> <FormLabel>Name (in English)</FormLabel> <FormControl> <Input placeholder="Full name in English" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="death_registration_no" render={({ field }) => ( <FormItem><FormLabel>১৭ ডিজিটের মৃত্যু নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Death Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="dod" render={({ field }) => ( <FormItem><FormLabel>মৃত্যুর তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                    <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>লিঙ্গ</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="লিঙ্গ নির্বাচন করুন" /></SelectTrigger></FormControl><SelectContent><SelectItem value="পুরুষ">পুরুষ</SelectItem><SelectItem value="মহিলা">মহিলা</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                </div>
            </>
        )}

        {step === 2 && (
            <div className="space-y-4 rounded-lg border p-6">
                <SectionTitle title="মৃত ব্যক্তির পিতা, মাতা ও স্বামী/স্ত্রীর তথ্য" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg">পিতার তথ্য</h3>
                        <FormField control={form.control} name="father_name_bn" render={({ field }) => (<FormItem><FormLabel>পিতার নাম (বাংলায়)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="father_name_en" render={({ field }) => (<FormItem><FormLabel>Father's Name (in English)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg">মাতার তথ্য</h3>
                        <FormField control={form.control} name="mother_name_bn" render={({ field }) => (<FormItem><FormLabel>মাতার নাম (বাংলায়)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="mother_name_en" render={({ field }) => (<FormItem><FormLabel>Mother's Name (in English)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                </div>
                <Separator className="my-6" />
                <FormField
                control={form.control}
                name="is_married"
                render={({ field }) => (
                    <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                    <FormControl>
                        <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                    </FormControl>
                    <FormLabel>বিবাহীত হলে টিক চিহ্ন দাও।</FormLabel>
                    </FormItem>
                )}
                />
                {watchIsMarried && (
                    <div className="space-y-4 pt-4 border-t mt-4">
                        <h3 className="font-medium text-lg">স্বামী/স্ত্রীর তথ্য (ঐচ্ছিক)</h3>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="spouse_name_bn" render={({ field }) => (<FormItem><FormLabel>স্বামীর/স্ত্রীর নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="আপনার স্বামী/স্ত্রীর নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={form.control} name="spouse_name_en" render={({ field }) => (<FormItem><FormLabel>Spouse's Name (in English)</FormLabel><FormControl><Input placeholder="Spouse's full name in English" {...field} /></FormControl><FormMessage /></FormItem>)} />
                        </div>
                    </div>
                )}
            </div>
        )}

        {step === 3 && (
            <>
                <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="জন্ম স্থানের ঠিকানা" />
                    <AddressFields form={form} fieldName="birth_address" />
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
                    {!form.watch('is_permanent_same_as_birth') && <AddressFields form={form} fieldName="permanent_address" onAddressChange={onAddressChange} />}
                </div>
            </>
        )}
        
        {step === 4 && (
            <div className="space-y-4 rounded-lg border p-6">
                <SectionTitle title="ওয়ারিশগণের তালিকা" />
                <div className="rounded-md border">
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>ক্রমিক নং</TableHead>
                        <TableHead>ওয়ারিশের নাম (বাংলায়)</TableHead>
                        <TableHead>ওয়ারিশের নাম (ইংরেজিতে)</TableHead>
                        <TableHead>জন্ম তারিখ</TableHead>
                        <TableHead>জন্ম নিবন্ধন নম্বর</TableHead>
                        <TableHead>সম্পর্ক (বাংলায়)</TableHead>
                        <TableHead>সম্পর্ক (ইংরেজিতে)</TableHead>
                        <TableHead>মন্তব্য (জীবিত/মৃত)</TableHead>
                        <TableHead></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {fields.map((item, index) => (
                        <TableRow key={item.id}>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.serial_no`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.name`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.name_en`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.dob`} render={({ field }) => (<FormItem><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.nid`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.relation`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.relation_en`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <FormField control={form.control} name={`heirs.${index}.comment`} render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                            </TableCell>
                            <TableCell>
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => remove(index)}
                                disabled={fields.length <= 1}
                            >
                                <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                            </TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </div>
                <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => append({ serial_no: (fields.length + 1).toString(), name: "", name_en: "", dob: "", nid: "", relation: "", relation_en: "", comment: "জীবিত" })}> <PlusCircle className="mr-2 h-4 w-4" /> আরও ওয়ারিশ যোগ করুন </Button>
            </div>
        )}

        {step === 5 && (
          <>
            <div className="space-y-4 rounded-lg border p-6">
                <SectionTitle title="প্রত্যয়ন" />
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
                        আমি এই মর্মে প্রত্যয়ন করিতেছি যে, আমার জ্ঞান ও বিশ্বাস মতে উপরে বর্ণিত সকল তথ্য সঠিক ও নির্ভুল।
                        </FormDescription>
                        <FormMessage />
                    </div>
                    </FormItem>
                )}
                />
            </div>
            
            <div className="space-y-4 rounded-lg border p-6 text-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField control={form.control} name="verifier_name" render={({ field }) => (<FormItem><FormLabel>যাচাইকারীর স্বাক্ষর (মেম্বার/চেয়ারম্যান)</FormLabel><FormControl><Input placeholder="যাচাইকারী কর্মকর্তার জন্য" disabled {...field} /></FormControl></FormItem>)} />
                    <FormField control={form.control} name="applicant_signature_name" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম ও স্বাক্ষর</FormLabel><FormControl><Input placeholder="আপনার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            </div>
          </>
        )}

        <div className="flex justify-between">
          {step > 1 && (
            <Button type="button" variant="outline" onClick={prevStep}>
              <ArrowLeft className="mr-2" />
              পূর্ববর্তী ধাপ
            </Button>
          )}
          <div className="flex-grow" />
          {step < 5 && (
             <Button type="button" onClick={nextStep} className="ml-auto">
              পরবর্তী ধাপ
              <ArrowRight className="ml-2" />
            </Button>
          )}
          {step === 5 && (
            <Button type="submit" disabled={isSubmitting} className="ml-auto">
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
          )}
        </div>
      </form>
    </Form>
  );
}
