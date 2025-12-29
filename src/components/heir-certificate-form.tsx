
"use client";

import { useForm, useFieldArray, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState, useRef, useEffect } from "react";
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
import { Checkbox } from "@/components/ui/checkbox";
import { HeirCertificateSchema } from "@/lib/schema";
import { divisions } from "@/lib/address-data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "./ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "./ui/progress";
import { useToast } from "@/hooks/use-toast";
import { AddressInfo } from "@/lib/types";


type FormValues = z.infer<typeof HeirCertificateSchema>;

interface HeirCertificateFormProps {
  onSubmit: (data: FormValues) => Promise<void>;
  onAddressChange: (address: AddressInfo | null) => void;
}

const SectionTitle = ({ title }: { title: string }) => (
  <h2 className="font-headline text-xl font-semibold text-primary">{title}</h2>
);


const AddressFields = ({
  form,
  fieldName,
  onAddressChange
}: {
  form: any;
  fieldName: "deceased_birth_address" | "deceased_permanent_address";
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
    if (fieldName === 'deceased_permanent_address' && onAddressChange) {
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


export default function HeirCertificateForm({ onSubmit, onAddressChange }: HeirCertificateFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(1);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(HeirCertificateSchema),
    defaultValues: {
      applicant_photo: "",
      applicant_name_bn: "",
      applicant_name_en: "",
      applicant_nid: "",
      applicant_dob: "",
      applicant_relation_with_deceased: "",
      
      deceased_name_bn: "",
      deceased_name_en: "",
      deceased_nid: "",
      deceased_dob: "",
      deceased_dod: "",
      
      deceased_father_name_bn: "",
      deceased_father_name_en: "",
      deceased_mother_name_bn: "",
      deceased_mother_name_en: "",

      is_deceased_married: false,
      
      deceased_birth_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_deceased_permanent_same_as_birth: false,
      deceased_permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      
      heirs: [{ serial_no: "১", name: "", nid: "", dob: "", relation: "", comment: "" }],
      
      declaration: false,
      applicant_signature_name: ""
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "heirs",
  });
  
  const watchDeceasedBirthAddress = form.watch("deceased_birth_address");
  const watchIsPermanentSame = form.watch("is_deceased_permanent_same_as_birth");
  const watchIsDeceasedMarried = form.watch("is_deceased_married");

  useEffect(() => {
    if (watchIsPermanentSame) {
      form.setValue("deceased_permanent_address", watchDeceasedBirthAddress, { shouldValidate: true });
    }
  }, [watchIsPermanentSame, watchDeceasedBirthAddress, form]);
  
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
        form.setValue("applicant_photo", dataUri, { shouldValidate: true });
      };
      reader.readAsDataURL(file);
    }
  };

  const nextStep = async () => {
    let fieldsToValidate: any[] = [];
    if (step === 1) {
      fieldsToValidate = ['applicant_photo', 'applicant_name_bn', 'applicant_name_en', 'applicant_nid', 'applicant_dob', 'applicant_relation_with_deceased', 'deceased_name_bn', 'deceased_name_en', 'deceased_nid', 'deceased_dob', 'deceased_dod'];
    } else if (step === 2) {
      fieldsToValidate = ['deceased_father_name_bn', 'deceased_father_name_en', 'deceased_mother_name_bn', 'deceased_mother_name_en'];
       if (watchIsDeceasedMarried) {
        fieldsToValidate.push('deceased_spouse_name_bn', 'deceased_spouse_name_en');
      }
    } else if (step === 3) {
      fieldsToValidate = ['deceased_birth_address', 'deceased_permanent_address'];
    } else if (step === 4) {
      fieldsToValidate = ['heirs']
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
                        name="applicant_photo"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>আবেদনকারীর ছবি আপলোড করুন</FormLabel>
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
                        <FormField control={form.control} name="applicant_name_bn" render={({ field }) => ( <FormItem><FormLabel>নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="সম্পূর্ণ নাম বাংলায়" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="applicant_name_en" render={({ field }) => ( <FormItem><FormLabel>Name (in English)</FormLabel><FormControl><Input placeholder="Full name in English" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="applicant_nid" render={({ field }) => ( <FormItem><FormLabel>১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="applicant_dob" render={({ field }) => ( <FormItem><FormLabel>জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                     <FormField control={form.control} name="applicant_relation_with_deceased" render={({ field }) => ( <FormItem><FormLabel>মৃত ব্যক্তির সাথে আবেদনকারীর সম্পর্ক</FormLabel><FormControl><Input placeholder="যেমন: পুত্র, কন্যা, স্ত্রী" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                 <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="মৃত ব্যক্তির তথ্য" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="deceased_name_bn" render={({ field }) => ( <FormItem><FormLabel>নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="মৃত ব্যক্তির সম্পূর্ণ নাম" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="deceased_name_en" render={({ field }) => ( <FormItem><FormLabel>Name (in English)</FormLabel><FormControl><Input placeholder="Deceased's full name" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                     <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField control={form.control} name="deceased_nid" render={({ field }) => ( <FormItem><FormLabel>১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                        <FormField control={form.control} name="deceased_dob" render={({ field }) => ( <FormItem><FormLabel>জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    </div>
                     <FormField control={form.control} name="deceased_dod" render={({ field }) => ( <FormItem><FormLabel>মৃত্যুর তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
            </>
        )}

        {step === 2 && (
          <div className="space-y-4 rounded-lg border p-6">
            <SectionTitle title="মৃত ব্যক্তির পিতা, মাতা ও স্বামী/স্ত্রীর তথ্য" />
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Father's Info */}
                <div className="space-y-4">
                    <h3 className="font-medium text-lg">পিতার তথ্য</h3>
                    <FormField control={form.control} name="deceased_father_nid" render={({ field }) => (<FormItem><FormLabel>পিতার ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_father_dob" render={({ field }) => (<FormItem><FormLabel>পিতার জন্ম তারিখ (ঐচ্ছিক)</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_father_name_bn" render={({ field }) => (<FormItem><FormLabel>পিতার নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="মৃত ব্যক্তির পিতার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_father_name_en" render={({ field }) => (<FormItem><FormLabel>Father's Name (in English)</FormLabel><FormControl><Input placeholder="Deceased's Father's name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
                 {/* Mother's Info */}
                <div className="space-y-4">
                    <h3 className="font-medium text-lg">মাতার তথ্য</h3>
                    <FormField control={form.control} name="deceased_mother_nid" render={({ field }) => (<FormItem><FormLabel>মাতার ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর (ঐচ্ছিক)</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_mother_dob" render={({ field }) => (<FormItem><FormLabel>মাতার জন্ম তারিখ (ঐচ্ছিক)</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_mother_name_bn" render={({ field }) => (<FormItem><FormLabel>মাতার নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="মৃত ব্যক্তির মাতার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_mother_name_en" render={({ field }) => (<FormItem><FormLabel>Mother's Name (in English)</FormLabel><FormControl><Input placeholder="Deceased's Mother's name" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
            </div>
             <Separator className="my-6" />
              <FormField
              control={form.control}
              name="is_deceased_married"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel>মৃত ব্যক্তি বিবাহিত হলে টিক চিহ্ন দিন।</FormLabel>
                </FormItem>
              )}
            />

            {watchIsDeceasedMarried && (
               <div className="space-y-4 pt-4 border-t mt-4">
                 <h3 className="font-medium text-lg">বিবাহিত হলে স্বামী/স্ত্রীর তথ্য</h3>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <FormField control={form.control} name="deceased_spouse_nid" render={({ field }) => (<FormItem><FormLabel>স্বামী/স্ত্রীর ১৭ ডিজিটের জন্ম নিবন্ধন নম্বর</FormLabel><FormControl><Input placeholder="17-digit Birth Registration Number" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem>)} />
                  <FormField control={form.control} name="deceased_spouse_dob" render={({ field }) => (<FormItem><FormLabel>স্বামী/স্ত্রীর জন্ম তারিখ</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <FormField control={form.control} name="deceased_spouse_name_bn" render={({ field }) => (<FormItem><FormLabel>স্বামীর/স্ত্রীর নাম (বাংলায়)</FormLabel><FormControl><Input placeholder="আপনার স্বামী/স্ত্রীর নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="deceased_spouse_name_en" render={({ field }) => (<FormItem><FormLabel>Spouse's Name (in English)</FormLabel><FormControl><Input placeholder="Spouse's full name in English" {...field} /></FormControl><FormMessage /></FormItem>)} />
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <>
            <div className="space-y-4 rounded-lg border p-6">
                <SectionTitle title="মৃত ব্যক্তির জন্মস্থানের ঠিকানা" />
                <AddressFields form={form} fieldName="deceased_birth_address" />
            </div>
            <div className="space-y-4 rounded-lg border p-6">
                <div className="flex items-center justify-between">
                    <SectionTitle title="মৃত ব্যক্তির স্থায়ী ঠিকানা" />
                    <FormField
                        control={form.control}
                        name="is_deceased_permanent_same_as_birth"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>জন্মস্থানের ঠিকানা ও স্থায়ী ঠিকানা একই</FormLabel>
                            </div>
                            </FormItem>
                        )}
                    />
                </div>
                {!form.watch('is_deceased_permanent_same_as_birth') && <AddressFields form={form} fieldName="deceased_permanent_address" onAddressChange={onAddressChange} />}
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
                                <TableHead className="w-[8%]">ক্রমিক নং</TableHead>
                                <TableHead className="w-[22%]">ওয়ারিশের নাম</TableHead>
                                <TableHead className="w-[20%]">জন্ম নিবন্ধন</TableHead>
                                <TableHead className="w-[15%]">জন্ম তারিখ</TableHead>
                                <TableHead className="w-[15%]">সম্পর্ক</TableHead>
                                <TableHead className="w-[15%]">মন্তব্য</TableHead>
                                <TableHead className="w-[5%]"></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                        {fields.map((item, index) => (
                            <TableRow key={item.id}>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.serial_no`} render={({ field }) => ( <FormItem><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.name`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="নাম" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.nid`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="জন্ম নিবন্ধন নম্বর" {...field} maxLength={17} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.dob`} render={({ field }) => ( <FormItem><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.relation`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="সম্পর্ক" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <FormField control={form.control} name={`heirs.${index}.comment`} render={({ field }) => ( <FormItem><FormControl><Input placeholder="মন্তব্য" {...field} /></FormControl><FormMessage /></FormItem> )} />
                                </TableCell>
                                <TableCell>
                                    <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1} > <Trash2 className="h-4 w-4 text-destructive" /> </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </div>
                 <Button type="button" variant="outline" size="sm" className="mt-2" onClick={() => { const nextSerial = fields.length + 1; const bengaliSerial = new Intl.NumberFormat('bn-BD').format(nextSerial); append({ serial_no: bengaliSerial, name: "", nid: "", dob: "", relation: "", comment: "" }); }} >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    আরও ওয়ারিশ যোগ করুন
                </Button>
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
                 <FormField control={form.control} name="applicant_signature_name" render={({ field }) => (<FormItem><FormLabel>আবেদনকারীর নাম ও স্বাক্ষর</FormLabel><FormControl><Input placeholder="আপনার নাম লিখুন" {...field} /></FormControl><FormMessage /></FormItem>)} />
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
