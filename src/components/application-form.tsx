
"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { useEffect, useState, useRef } from "react";
import { Send, Loader2, User, Upload, PlusCircle, Trash2 } from "lucide-react";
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
import { ApplicationSchema } from "@/lib/schema";
import { divisions } from "@/lib/address-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AddressInfo } from "@/lib/types";
import { Textarea } from "./ui/textarea";


type ApplicationFormValues = z.infer<typeof ApplicationSchema>;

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
  fieldName: "birth_address" | "permanent_address" | "current_address";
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
            upazila: upazilaData.name_bn,
            district: districtData.name_bn,
         });
      } else {
        onAddressChange(null);
      }
    }
  }, [selectedDivision, selectedDistrict, selectedUpazila, selectedUnion, selectedWard, fieldName, onAddressChange, districts, upazilas, unions]);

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
)};

export default function ApplicationForm({ onSubmit, onAddressChange }: ApplicationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(ApplicationSchema),
    defaultValues: {
      photo: "",
      name_bn: "",
      name_en: "",
      death_registration_no: "",
      dod: "",
      gender: "",
      birth_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      father_name_bn: "",
      father_name_en: "",
      father_nationality: "বাংলাদেশী",
      mother_name_bn: "",
      mother_name_en: "",
      mother_nationality: "বাংলাদেশী",
      spouse_name_bn: "",
      spouse_name_en: "",
      spouse_nationality: "বাংলাদেশী",
      is_permanent_same_as_birth: false,
      permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_current_same_as_permanent: false,
      current_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      heirs: [{ serial_no: "১", name: "", name_en: "", nid: "", age: "", relation: "", comment: "" }],
      certificate_comment: "",
      declaration: false,
      applicant_relation: "",
      applicant_nid: "",
      applicant_dob: "",
      applicant_name: "",
      applicant_phone: "",
      verifier_name: "",
      applicant_signature_name: ""
    },
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "heirs",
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

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        <div className="space-y-4 rounded-lg border p-6">
          <SectionTitle title="মৃত ব্যক্তির পরিচিতি / Deceased Person's Details" />
           <FormField
              control={form.control}
              name="photo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>আবেদনকারীর ছবি / Applicant's Photo</FormLabel>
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
                  <FormDescription>পাসপোর্ট সাইজের রঙিন ছবি আপলোড করুন। / Upload a passport-size color photograph.</FormDescription>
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
                  <FormLabel>মৃত ব্যক্তির নাম (বাংলায়)</FormLabel>
                  <FormControl>
                    <Input placeholder="মৃত ব্যক্তির পুরো নাম বাংলায়" {...field} />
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
                  <FormLabel>Deceased Person's Name (in English)</FormLabel>
                  <FormControl>
                    <Input placeholder="Deceased person's full name in English" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
             <FormField
              control={form.control}
              name="death_registration_no"
              render={({ field }) => (
                <FormItem className="md:col-span-2">
                  <FormLabel>১৭ ডিজিটের মৃত্যু নিবন্ধন নম্বর / 17-digit Death Registration No.</FormLabel>
                  <FormControl>
                    <Input placeholder="17-digit Death Registration Number" {...field} maxLength={17} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dod"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>মৃত্যুর তারিখ / Date of Death</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
           <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>লিঙ্গ / Gender</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="লিঙ্গ নির্বাচন করুন" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="পুরুষ">পুরুষ / Male</SelectItem>
                      <SelectItem value="নারী">নারী / Female</SelectItem>
                      <SelectItem value="তৃতীয় লিঙ্গ">তৃতীয় লিঙ্গ / Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="জন্ম স্থানের ঠিকানা / Place of Birth" />
            <AddressFields form={form} fieldName="birth_address" />
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="পিতা ও মাতার তথ্য / Parents' Information" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField control={form.control} name="father_name_bn" render={({ field }) => (<FormItem><FormLabel>পিতার নাম (বাংলায়)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="father_name_en" render={({ field }) => (<FormItem><FormLabel>Father's Name (in English)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
            <FormField control={form.control} name="father_nationality" render={({ field }) => (<FormItem><FormLabel>পিতার জাতীয়তা / Father's Nationality</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            <Separator className="my-6" />
             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField control={form.control} name="mother_name_bn" render={({ field }) => (<FormItem><FormLabel>মাতার নাম (বাংলায়)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="mother_name_en" render={({ field }) => (<FormItem><FormLabel>Mother's Name (in English)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
            <FormField control={form.control} name="mother_nationality" render={({ field }) => (<FormItem><FormLabel>মাতার জাতীয়তা / Mother's Nationality</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
        </div>
        
        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="স্বামীর/স্ত্রীর তথ্য (ঐচ্ছিক) / Spouse's Information (Optional)" />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField control={form.control} name="spouse_name_bn" render={({ field }) => (<FormItem><FormLabel>স্বামীর/স্ত্রীর নাম (বাংলায়)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="spouse_name_en" render={({ field }) => (<FormItem><FormLabel>Spouse's Name (in English)</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
            <FormField control={form.control} name="spouse_nationality" render={({ field }) => (<FormItem><FormLabel>স্বামীর/স্ত্রীর জাতীয়তা / Spouse's Nationality</FormLabel><FormControl><Input placeholder="বাংলাদেশী" {...field} /></FormControl><FormMessage /></FormItem>)} />
        </div>

        <div className="space-y-4 rounded-lg border p-6">
            <div className="flex items-center justify-between">
                <SectionTitle title="স্থায়ী ঠিকানা / Permanent Address" />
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

        <div className="space-y-4 rounded-lg border p-6">
             <div className="flex items-center justify-between">
                <SectionTitle title="বর্তমান ঠিকানা / Current Address" />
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

        <div className="space-y-4 rounded-lg border p-6">
          <SectionTitle title="ওয়ারিশগণের তালিকা" />
            <div className="rounded-md border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead className="w-[10%]">ক্রমিক নং</TableHead>
                    <TableHead className="w-[25%]">ওয়ারিশগনের নাম (বাংলা ও ইংরেজি)</TableHead>
                    <TableHead className="w-[20%]">১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</TableHead>
                    <TableHead className="w-[10%]">বয়স</TableHead>
                    <TableHead className="w-[15%]">সম্পর্ক</TableHead>
                    <TableHead className="w-[15%]">মন্তব্য</TableHead>
                    <TableHead className="w-[5%]"></TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {fields.map((item, index) => (
                    <TableRow key={item.id}>
                     <TableCell>
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.serial_no`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="নং" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </TableCell>
                    <TableCell>
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.name`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="বাংলায় নাম" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.name_en`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="in English" {...field} className="mt-2"/>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </TableCell>
                    <TableCell>
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.nid`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="জন্ম নিবন্ধন নম্বর" {...field} maxLength={17} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </TableCell>
                    <TableCell>
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.age`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="বয়স" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </TableCell>
                    <TableCell>
                         <FormField
                            control={form.control}
                            name={`heirs.${index}.relation`}
                            render={({ field }) => (
                                <FormItem>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="সম্পর্ক নির্বাচন করুন" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="স্বামী">স্বামী</SelectItem>
                                        <SelectItem value="স্ত্রী">স্ত্রী</SelectItem>
                                        <SelectItem value="পুত্র">পুত্র</SelectItem>
                                        <SelectItem value="কন্যা">কন্যা</SelectItem>
                                        <SelectItem value="পিতা">পিতা</SelectItem>
                                        <SelectItem value="মাতা">মাতা</SelectItem>
                                        <SelectItem value="ভাই">ভাই</SelectItem>
                                        <SelectItem value="বোন">বোন</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </TableCell>
                    <TableCell>
                        <FormField
                        control={form.control}
                        name={`heirs.${index}.comment`}
                        render={({ field }) => (
                            <FormItem>
                            <FormControl>
                                <Input placeholder="মৃত হলে 'মৃত' লিখুন" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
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
            <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={() => {
                  const nextSerial = fields.length + 1;
                  const bengaliSerial = new Intl.NumberFormat('bn-BD').format(nextSerial);
                  append({ serial_no: bengaliSerial, name: "", name_en: "", nid: "", age: "", relation: "", comment: "" });
                }}
            >
                <PlusCircle className="mr-2 h-4 w-4" />
                আরও ওয়ারিশ যোগ করুন
            </Button>
        </div>
        
         <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="সনদের জন্য মন্তব্য (ঐচ্ছিক)" />
            <FormField
              control={form.control}
              name="certificate_comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>মন্তব্য</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="এখানে সনদের জন্য প্রয়োজনীয় অতিরিক্ত তথ্য বা মন্তব্য লিখুন..."
                      className="resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    এখানে যা লিখবেন, তা সনদের মূল বিবরণের সাথে যুক্ত হবে।
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>


        <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="আবেদনকারীর তথ্য ও প্রত্যয়ন / Applicant's Information & Declaration" />
             <FormField
              control={form.control}
              name="applicant_relation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>মৃত ব্যক্তির সহিত আবেদনকারীর সম্পর্ক</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="সম্পর্ক নির্বাচন করুন" /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="পিতা">পিতা</SelectItem>
                      <SelectItem value="মাতা">মাতা</SelectItem>
                      <SelectItem value="পুত্র">পুত্র</SelectItem>
                      <SelectItem value="কন্যা">কন্যা</SelectItem>
                      <SelectItem value="স্ত্রী">স্ত্রী</SelectItem>
                      <SelectItem value="স্বামী">স্বামী</SelectItem>
                      <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="space-y-4 rounded-md border bg-muted/50 p-4 animate-in fade-in-50">
                <FormField control={form.control} name="applicant_name" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম / Applicant's Name</FormLabel><FormControl><Input placeholder="আবেদনকারীর পুরো নাম" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="applicant_phone" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর মোবাইল নম্বর / Applicant's Mobile No.</FormLabel><FormControl><Input placeholder="মোবাইল নম্বর" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="applicant_nid" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17 Digit BRN" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="applicant_dob" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর জন্ম তারিখ / Applicant's Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
                    <FormLabel>আবেদনকারীর প্রত্যয়ন / Applicant's Declaration</FormLabel>
                    <FormDescription>
                      আমি সজ্ঞানে ঘোষণা করিতেছি যে, উপরে বর্ণিত যাবতীয় তথ্য সঠিক এবং আমার জানামতে মৃত ব্যক্তির উল্লেখিত ওয়ারিশগণ ব্যতীত আর কোন ওয়ারিশ নাই। যদি ভবিষ্যতে আরও ওয়ারিশ পাওয়া যায়, তবে তাদের অংশ প্রদানে আমি আইনত বাধ্য থাকিব।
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
                <FormField control={form.control} name="applicant_signature_name" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম ও স্বাক্ষর / Applicant's Name & Signature</FormLabel><FormControl><Input placeholder="আপনার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
            </div>
        </div>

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
