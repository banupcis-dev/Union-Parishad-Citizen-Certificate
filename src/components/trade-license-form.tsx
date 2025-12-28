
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
      photo: "",
      name_bn: "",
      name_en: "",
      gender: "",
      resident_type: "",
      applicant_phone: "",
      education: "",
      religion: "",
      profession: "",
      business_name: "",
      business_type: "",
      capital_amount: "",
      father_nid: "",
      father_dob: "",
      father_name_bn: "",
      father_name_en: "",
      father_nationality: "বাংলাদেশী",
      mother_nid: "",
      mother_dob: "",
      mother_name_bn: "",
      mother_name_en: "",
      mother_nationality: "বাংলাদেশী",
      nid: "",
      dob: "",
      nationality: "বাংলাদেশী",
      birth_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_permanent_same_as_birth: false,
      permanent_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      is_current_same_as_permanent: false,
      current_address: { country: "Bangladesh", division: "", district: "", upazila: "", union: "", ward: "", post_office: "", post_office_en: "", village: "", village_en: "", house_name: "", house_name_en: "", holding_no: "", holding_no_en: "" },
      signature: "",
      date: new Date().toISOString().split("T")[0],
      declaration: false,
    },
  });
  
  const watchBirthAddress = form.watch("birth_address");
  const watchPermanentAddress = form.watch("permanent_address");
  const watchIsPermanentSame = form.watch("is_permanent_same_as_birth");
  const watchIsCurrentSame = form.watch("is_current_same_as_permanent");

  const watchFatherNid = form.watch("father_nid");
  const watchFatherDob = form.watch("father_dob");
  const watchMotherNid = form.watch("mother_nid");
  const watchMotherDob = form.watch("mother_dob");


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
  
  const findParentInfo = async (nid: string | undefined, dob: string | undefined, type: 'father' | 'mother') => {
    if (nid && nid.length === 17 && dob) {
        console.log(`Searching for ${type} with NID: ${nid} and DOB: ${dob}`);
        const mockDatabase: { [key: string]: { name_bn: string, name_en: string } } = {
            "12345678901234567-1970-01-01": { name_bn: "মোঃ আবুল কালাম", name_en: "Md. Abul Kalam" },
            "98765432109876543-1975-02-15": { name_bn: "ফাতেমা বেগম", name_en: "Fatema Begum" },
        };
        const key = `${nid}-${dob}`;
        const parent = mockDatabase[key];
        if (parent) {
            form.setValue(`${type}_name_bn`, parent.name_bn);
            form.setValue(`${type}_name_en`, parent.name_en);
        } else {
             console.log(`${type} not found in mock database.`);
        }
    }
  };
  
  useEffect(() => {
      findParentInfo(watchFatherNid, watchFatherDob, 'father');
  }, [watchFatherNid, watchFatherDob, form]);

  useEffect(() => {
      findParentInfo(watchMotherNid, watchMotherDob, 'mother');
  }, [watchMotherNid, watchMotherDob, form]);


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
    let fieldsToValidate: (keyof FormValues)[] = [];
     if (step === 1) {
      fieldsToValidate = ['photo', 'name_bn', 'name_en', 'nid', 'dob', 'gender', 'resident_type', 'applicant_phone', 'nationality', 'business_name', 'business_type', 'capital_amount', 'current_address'];
    } else if (step === 2) {
       fieldsToValidate = ['education', 'profession', 'religion', 'birth_address', 'father_name_bn', 'father_name_en', 'father_nationality', 'mother_name_bn', 'mother_name_en', 'mother_nationality', 'permanent_address'];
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
        <Progress value={(step / 3) * 100} className="w-full" />
        <p className="text-center text-sm text-muted-foreground mt-2">ধাপ {step} / 3</p>
      </div>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        {step === 1 && (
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
                    <FormField
                    control={form.control}
                    name="name_bn"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>প্রোপ্রাইটরের নাম (বাংলায়)</FormLabel>
                        <FormControl>
                            <Input placeholder="প্রোপ্রাইটরের সম্পূর্ণ নাম বাংলায় লিখুন" {...field} />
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
                        <FormLabel>Proprietor's Name (in English)</FormLabel>
                        <FormControl>
                            <Input placeholder="Proprietor's full name in English" {...field} />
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
                            <Input placeholder="প্রোপ্রাইটরের জন্ম নিবন্ধন নম্বর" maxLength={17} {...field} />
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
                            <SelectItem value="অন্যান্য">অন্যান্য / Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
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
                        name="nationality"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>জাতীয়তা</FormLabel>
                            <FormControl>
                                <Input {...field} />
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
                </div>
                 <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="ব্যবসার তথ্য" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="business_name"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>ব্যবসার নাম</FormLabel>
                                <FormControl>
                                    <Input placeholder="আপনার ব্যবসার নাম লিখুন" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="business_type"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>ব্যবসার ধরণ</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="ব্যবসার ধরণ নির্বাচন করুন" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="মুদি দোকান">মুদি দোকান</SelectItem>
                                        <SelectItem value="ফার্মেসি">ফার্মেসি</SelectItem>
                                        <SelectItem value="রেস্টুরেন্ট/হোটেল">রেস্টুরেন্ট/হোটেল</SelectItem>
                                        <SelectItem value="কাপড়ের দোকান">কাপড়ের দোকান</SelectItem>
                                        <SelectItem value="ইলেকট্রনিক্স শপ">ইলেকট্রনিক্স শপ</SelectItem>
                                        <SelectItem value="হার্ডওয়্যার স্টোর">হার্ডওয়্যার স্টোর</SelectItem>
                                        <SelectItem value="সেলুন/বিউটি পার্লার">সেলুন/বিউটি পার্লার</SelectItem>
                                        <SelectItem value="কৃষিপণ্য ব্যবসা">কৃষিপণ্য ব্যবসা</SelectItem>
                                        <SelectItem value="উৎপাদনকারী/ফ্যাক্টরি">উৎপাদনকারী/ফ্যাক্টরি</SelectItem>
                                        <SelectItem value="আইটি/সফটওয়্যার ফার্ম">আইটি/সফটওয়্যার ফার্ম</SelectItem>
                                        <SelectItem value="পরিবহন ব্যবসা">পরিবহন ব্যবসা</SelectItem>
                                        <SelectItem value="শিক্ষা প্রতিষ্ঠান">শিক্ষা প্রতিষ্ঠান</SelectItem>
                                        <SelectItem value="ঠিকাদারি প্রতিষ্ঠান">ঠিকাদারি প্রতিষ্ঠান</SelectItem>
                                        <SelectItem value="আমদানি-রপ্তানি">আমদানি-রপ্তানি</SelectItem>
                                        <SelectItem value="পরামর্শ কেন্দ্র">পরামর্শ কেন্দ্র</SelectItem>
                                        <SelectItem value="রিয়েল এস্টেট">রিয়েল এস্টেট</SelectItem>
                                        <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                                    </SelectContent>
                                </Select>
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
                    <div className="flex items-center justify-between">
                        <SectionTitle title="ব্যবসায়িক ঠিকানা" />
                        <FormField
                            control={form.control}
                            name="is_current_same_as_permanent"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>স্থায়ী ঠিকানা ও ব্যবসায়িক ঠিকানা একই</FormLabel>
                                </div>
                                </FormItem>
                            )}
                        />
                    </div>
                    {!form.watch('is_current_same_as_permanent') && <AddressFields form={form} fieldName="current_address" />}
                </div>
            </>
        )}

        {step === 2 && (
            <>
                 <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="শিক্ষাগত যোগ্যতা ও অন্যান্য তথ্য" />
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <FormField
                            control={form.control}
                            name="religion"
                            render={({ field }) => (
                            <FormItem>
                                <FormLabel>ধর্ম</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                        <SelectValue placeholder="ধর্ম নির্বাচন করুন" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="ইসলাম">ইসলাম</SelectItem>
                                        <SelectItem value="হিন্দু">হিন্দু</SelectItem>
                                        <SelectItem value="বৌদ্ধ">বৌদ্ধ</SelectItem>
                                        <SelectItem value="খ্রিস্টান">খ্রিস্টান</SelectItem>
                                        <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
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
                                        <SelectItem value="কামার">কামার</SelectItem>
                                        <SelectItem value="কুমার">কুমার</SelectItem>
                                        <SelectItem value="তাঁতি">তাঁতি</SelectItem>
                                        <SelectItem value="জেলে">জেলে</SelectItem>
                                        <SelectItem value="অন্যান্য">অন্যান্য</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                            )}
                        />
                    </div>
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
                                <SelectItem value="প্রাথমিক শিক্ষা সমাপনী (PSC)/ইবতেদায়ী">প্রাথমিক শিক্ষা সমাপনী (PSC)/ইবতেদায়ী</SelectItem>
                                <SelectItem value="জুনিয়র স্কুল সার্টিফিকেট (JSC)/জুনিয়র দাখিল সার্টিফিকেট (JDC)">জুনিয়র স্কুল সার্টিফিকেট (JSC)/জুনিয়র দাখিল সার্টিফিকেট (JDC)</SelectItem>
                                <SelectItem value="মাধ্যমিক স্কুল সার্টিফিকেট (SSC)/দাখিল">মাধ্যমিক স্কুল সার্টিফিকেট (SSC)/দাখিল</SelectItem>
                                <SelectItem value="উচ্চ মাধ্যমিক সার্টিফিকেট (HSC)/আলিম">উচ্চ মাধ্যমিক সার্টিফিকেট (HSC)/আলিম</SelectItem>
                                <SelectItem value="ডিপ্লোমা">ডিপ্লোমা</SelectItem>
                                <SelectItem value="স্নাতক (পাস)">স্নাতক (পাস)</SelectItem>
                                <SelectItem value="স্নাতক (সম্মান)">স্নাতক (সম্মান)</SelectItem>
                                <SelectItem value="ফাজিল">ফাজিল</SelectItem>
                                <SelectItem value="স্নাতকোত্তর">স্নাতকোত্তর</SelectItem>
                                <SelectItem value="কামিল">কামিল</SelectItem>
                                <SelectItem value="ডক্টরেট (PhD)">ডক্টরেট (PhD)</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                </div>
                
                <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="জন্ম স্থানের ঠিকানা" />
                    <AddressFields form={form} fieldName="birth_address" />
                </div>

                <div className="space-y-4 rounded-lg border p-6">
                    <SectionTitle title="পিতা ও মাতার তথ্য" />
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
                    <FormField control={form.control} name="father_nationality" render={({ field }) => (<FormItem><FormLabel>পিতার জাতীয়তা / Father's Nationality</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <Separator className="my-6" />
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
                    <FormField control={form.control} name="mother_nationality" render={({ field }) => (<FormItem><FormLabel>মাতার জাতীয়তা / Mother's Nationality</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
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
                            <FormLabel>আবেদনকারীর প্রত্যয়ন / Applicant's Declaration</FormLabel>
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
            </>
        )}

        <div className="flex justify-between">
          {step > 1 && (
            <Button type="button" variant="outline" onClick={prevStep}>
              <ArrowLeft className="mr-2" />
              পূর্ববর্তী ধাপ
            </Button>
          )}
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
