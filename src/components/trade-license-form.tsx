
"use client";

import { useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useRef, useEffect } from "react";
import { Send, Loader2, User, Upload, ArrowLeft, ArrowRight } from "lucide-react";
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
import { TradeLicenseSchema } from "@/lib/schema";
import { divisions } from "@/lib/address-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import { useToast } from "@/hooks/use-toast";
import { AddressInfo } from "@/lib/types";


type FormValues = z.infer<typeof TradeLicenseSchema>;

interface TradeLicenseFormProps {
  onSubmit: (data: FormValues) => Promise<void>;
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
  fieldName: "permanent_address" | "current_address";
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
    if (fieldName === 'current_address' && onAddressChange) {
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
    if(selectedDivision) form.setValue(`${fieldName}.ward`, '', { shouldValidate: false });
  }, [selectedDivision, fieldName, form]);

  useEffect(() => {
    if(selectedDistrict) form.setValue(`${fieldName}.upazila`, '', { shouldValidate: false });
    if(selectedDistrict) form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
    if(selectedDistrict) form.setValue(`${fieldName}.ward`, '', { shouldValidate: false });
  }, [selectedDistrict, fieldName, form]);

  useEffect(() => {
    if(selectedUpazila) form.setValue(`${fieldName}.union`, '', { shouldValidate: false });
    if(selectedUpazila) form.setValue(`${fieldName}.ward`, '', { shouldValidate: false });
  }, [selectedUpazila, fieldName, form]);

  useEffect(() => {
    if(selectedUnion) form.setValue(`${fieldName}.ward`, '', { shouldValidate: false });
  }, [selectedUnion, fieldName, form]);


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

    {selectedDivision && (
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
        {selectedDistrict && (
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
        )}
      </div>
    )}

    {selectedUpazila && (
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
        {selectedUnion && (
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
        )}
      </div>
    )}
    
    {selectedWard && (
      <>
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
    )}
  </>
)};


export default function TradeLicenseForm({ onSubmit, onAddressChange }: TradeLicenseFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(TradeLicenseSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      business_name: "",
      business_name_en: "",
      business_type: "",
      business_type_en: "",
      capital_amount: "",
      current_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      photo: "",
      name_bn: "",
      name_en: "",
      nid: "",
      dob: "",
      gender: "",
      applicant_phone: "",
      father_name_bn: "",
      father_name_en: "",
      mother_name_bn: "",
      mother_name_en: "",
      is_permanent_same_as_current: false,
      permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      declaration: false,
      signature: "",
    },
  });
  
  const watchCurrentAddress = form.watch("current_address");
  const watchIsPermanentSame = form.watch("is_permanent_same_as_current");


  useEffect(() => {
    if (watchIsPermanentSame) {
      form.setValue("permanent_address", watchCurrentAddress, { shouldValidate: true });
    }
  }, [watchIsPermanentSame, watchCurrentAddress, form]);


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

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
     if (step === 1) {
      fieldsToValidate = ['business_name', 'business_name_en', 'business_type', 'business_type_en', 'capital_amount', 'current_address'];
    } else if (step === 2) {
       fieldsToValidate = ['photo', 'name_bn', 'name_en', 'nid', 'dob', 'gender', 'applicant_phone', 'father_name_bn', 'father_name_en', 'mother_name_bn', 'mother_name_en', 'permanent_address'];
    }

    const isValid = await form.trigger(fieldsToValidate);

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


  return (
    <Form {...form}>
       <div className="mb-8">
        <Progress value={(step / 3) * 100} className="w-full" />
        <p className="text-center text-sm text-muted-foreground mt-2">ধাপ {step} / 3</p>
      </div>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        {step === 1 && (
            <>
                 <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="ব্যবসার তথ্য" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="business_name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>ব্যবসার নাম (বাংলায়)</FormLabel>
                                <FormControl>
                                    <Input placeholder="আপনার ব্যবসার নাম লিখুন" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="business_name_en"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Business Name (in English)</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter your business name" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="business_type"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>ব্যবসার ধরণ (বাংলায়)</FormLabel>
                                 <FormControl>
                                    <Input placeholder="যেমন: মুদি দোকান, ফার্মেসি" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="business_type_en"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>Business Type (in English)</FormLabel>
                                 <FormControl>
                                    <Input placeholder="e.g. Grocery, Pharmacy" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="capital_amount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>মূলধনের পরিমাণ (টাকায়)</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="যেমন: ১০০০০০" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="ব্যবসায়িক ঠিকানা" />
                    <AddressFields form={form} fieldName="current_address" onAddressChange={onAddressChange} />
                </div>
            </>
        )}

        {step === 2 && (
            <>
              <div className="space-y-4 rounded-lg border p-6">
                <SectionTitle title="প্রোপ্রাইটরের পরিচিতি" />
                <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>প্রোপ্রাইটরের ছবি</FormLabel>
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
                    <FormField control={form.control} name="name_bn" render={({ field }) => ( <FormItem><FormLabel>প্রোপ্রাইটরের নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="প্রোপ্রাইটরের সম্পূর্ণ নাম বাংলায়" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="name_en" render={({ field }) => ( <FormItem><FormLabel>Proprietor's Name (in English)</FormLabel><FormControl><Input placeholder="Proprietor's full name in English" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="nid" render={({ field }) => ( <FormItem><FormLabel>১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="dob" render={({ field }) => ( <FormItem><FormLabel>জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>লিঙ্গ / Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="লিঙ্গ নির্বাচন করুন" /></SelectTrigger></FormControl><SelectContent><SelectItem value="পুরুষ">পুরুষ / Male</SelectItem><SelectItem value="মহিলা">মহিলা / Female</SelectItem><SelectItem value="অন্যান্য">অন্যান্য / Other</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="applicant_phone" render={({ field }) => ( <FormItem><FormLabel>আবেদনকারীর মোবাইল নম্বর</FormLabel><FormControl><Input placeholder="মোবাইল নম্বর" maxLength={11} {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="father_name_bn" render={({ field }) => (<FormItem><FormLabel>পিতার নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="আপনার পিতার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="father_name_en" render={({ field }) => (<FormItem><FormLabel>Father's Name (in English)</FormLabel><FormControl><Input placeholder="Father's full name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="mother_name_bn" render={({ field }) => (<FormItem><FormLabel>মাতার নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="আপনার মাতার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="mother_name_en" render={({ field }) => (<FormItem><FormLabel>Mother's Name (in English)</FormLabel><FormControl><Input placeholder="Mother's full name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
              </div>

               <div className="space-y-4 rounded-lg border p-6">
                    <div className="flex items-center justify-between">
                        <SectionTitle title="স্থায়ী ঠিকানা" />
                        <FormField
                            control={form.control}
                            name="is_permanent_same_as_current"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>ব্যবসায়িক ও স্থায়ী ঠিকানা একই</FormLabel>
                                </div>
                                </FormItem>
                            )}
                        />
                    </div>
                    {!form.watch('is_permanent_same_as_current') && <AddressFields form={form} fieldName="permanent_address" />}
                </div>
            </>
        )}
        
        {step === 3 && (
            <>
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
                
                <div className="space-y-4 rounded-lg border p-6 text-center">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormField control={form.control} name="verifier_name" render={({ field }) => (<FormItem><FormLabel>যাচাইকারীর স্বাক্ষর (মেম্বার/চেয়ারম্যান)</FormLabel><FormControl><Input placeholder="যাচাইকারী কর্মকর্তার জন্য" disabled {...field} /></FormControl></FormItem>)} />
                        <FormField control={form.control} name="signature" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম ও স্বাক্ষর</FormLabel><FormControl><Input placeholder="আপনার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
          {step < 3 && (
             <Button type="button" onClick={nextStep} className="ml-auto">
              পরবর্তী ধাপ
              <ArrowRight className="ml-2" />
            </Button>
          )}
          {step === 3 && (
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
