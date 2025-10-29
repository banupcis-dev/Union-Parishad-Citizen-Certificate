
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import Image from "next/image";
import { ApplicationData, Status } from "@/lib/types";

interface ApplicationDetailsProps {
  applicationData: ApplicationData;
}

const statusVariant: Record<Status, "default" | "secondary" | "destructive"> = {
    Approved: "default",
    Pending: "secondary",
    Rejected: "destructive",
};

const getDeliveryDate = (submissionDate: string) => {
    const date = new Date(submissionDate);
    date.setDate(date.getDate() + 15);
    return date.toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
}

const DetailRow = ({ label, value }: { label: string, value?: string | null | boolean }) => (
    value ? <div><span className="font-semibold">{label}:</span> {typeof value === 'boolean' ? (value ? 'হ্যাঁ' : 'না') : value}</div> : null
);

export function ApplicationDetails({ applicationData }: ApplicationDetailsProps) {
  if (!applicationData) return null;
  
  const getFullAddress = (address: ApplicationData['current_address'], lang: 'bn' | 'en') => {
      if(lang === 'bn') {
          return `${address.house_name}, ${address.village}, ${address.post_office}, ওয়ার্ড-${address.ward}, ${address.union.split(' / ')[0]}, ${address.upazila}, ${address.district}, ${address.division}`;
      }
      return `${address.house_name_en}, ${address.village_en}, ${address.post_office_en}, Ward-${address.ward}, ${address.union.split(' / ')[1] || address.union.split(' / ')[0]}, ${address.upazila}, ${address.district}, ${address.division}`;
  }
  
  const isWarishCertificate = applicationData.heirs && applicationData.heirs.length > 0;


  return (
    <Card className="print-card w-full max-w-4xl text-left mt-6">
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-center gap-4">
             {applicationData.photo && (
                <Image src={applicationData.photo} alt="Applicant's Photo" width={100} height={120} className="rounded-md border p-1" />
             )}
             <div className="text-center sm:text-left">
                <CardTitle className="font-headline text-xl print-title">আবেদনের তথ্য</CardTitle>
                <CardDescription>আপনার আবেদনের বিস্তারিত নিচে দেওয়া হলো।</CardDescription>
             </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <DetailRow label="আবেদন আইডি" value={applicationData.id} />
            <DetailRow label="স্ট্যাটাস" value={applicationData.status} />
            {isWarishCertificate ? (
              <>
                <DetailRow label="মৃত ব্যক্তির নাম (বাংলা)" value={applicationData.name_bn} />
                <DetailRow label="Deceased Person's Name (English)" value={applicationData.name_en} />
                <DetailRow label="মৃত্যুর তারিখ" value={new Date(applicationData.dod).toLocaleDateString('bn-BD')} />
                <DetailRow label="লিঙ্গ" value={applicationData.gender} />
                <DetailRow label="মৃত্যু নিবন্ধন নং" value={applicationData.death_registration_no} />
              </>
            ) : (
               <>
                <DetailRow label="নাগরিকের নাম (বাংলা)" value={applicationData.name_bn} />
                <DetailRow label="Citizen's Name (English)" value={applicationData.name_en} />
                <DetailRow label="জন্ম তারিখ" value={new Date(applicationData.applicant_dob).toLocaleDateString('bn-BD')} />
                <DetailRow label="লিঙ্গ" value={applicationData.gender} />
                <DetailRow label="জন্ম নিবন্ধন নং" value={applicationData.applicant_nid} />
                <DetailRow label="মোবাইল" value={applicationData.applicant_phone} />
               </>
            )}
            
        </div>

        <div className="border-t pt-4 mt-4">
            <h3 className="font-semibold mb-2 text-base">পিতা ও মাতার তথ্য</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                <DetailRow label="পিতার নাম" value={applicationData.father_name_bn} />
                <DetailRow label="Father's Name" value={applicationData.father_name_en} />
                <DetailRow label="মাতার নাম" value={applicationData.mother_name_bn} />
                <DetailRow label="Mother's Name" value={applicationData.mother_name_en} />
            </div>
        </div>
        
        {isWarishCertificate && (
             <div className="border-t pt-4 mt-4">
                <h3 className="font-semibold mb-2 text-base">আবেদনকারী</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                    <DetailRow label="নাম" value={applicationData.applicant_name} />
                    <DetailRow label="সম্পর্ক" value={applicationData.applicant_relation} />
                    <DetailRow label="জন্ম তারিখ" value={new Date(applicationData.applicant_dob).toLocaleDateString('bn-BD')} />
                    <DetailRow label="মোবাইল" value={applicationData.applicant_phone} />
                    <DetailRow label="জন্ম নিবন্ধন" value={applicationData.applicant_nid} />
                </div>
            </div>
        )}

        <div className="border-t pt-4 mt-4">
            <h3 className="font-semibold mb-2 text-base">জন্মস্থানের ঠিকানা</h3>
             <p className="text-sm">{getFullAddress(applicationData.birth_address, 'bn')}</p>
             <p className="text-sm">{getFullAddress(applicationData.birth_address, 'en')}</p>
        </div>

        <div className="border-t pt-4 mt-4">
            <h3 className="font-semibold mb-2 text-base">স্থায়ী ঠিকানা</h3>
             <p className="text-sm">{getFullAddress(applicationData.permanent_address, 'bn')}</p>
             <p className="text-sm">{getFullAddress(applicationData.permanent_address, 'en')}</p>
        </div>
        
        <div className="border-t pt-4 mt-4">
            <h3 className="font-semibold mb-2 text-base">বর্তমান ঠিকানা</h3>
             <p className="text-sm">{getFullAddress(applicationData.current_address, 'bn')}</p>
             <p className="text-sm">{getFullAddress(applicationData.current_address, 'en')}</p>
        </div>
        
        <div className="border-t pt-4 mt-4">
             <p><strong>আবেদন জমা দেওয়ার তারিখ:</strong> {new Date(applicationData.submissionDate).toLocaleDateString('bn-BD')}</p>
             <p><strong>সনদপত্র পাওয়ার সম্ভাব্য তারিখ:</strong> {getDeliveryDate(applicationData.submissionDate)}</p>
        </div>
        
        <div className="border-t pt-4 mt-4 flex justify-between text-xs">
            <div>
                 <p className="font-semibold">{applicationData.applicant_signature_name}</p>
                <p className="mt-8 border-t-2 border-dashed w-48 text-center pt-2">আবেদনকারীর স্বাক্ষর</p>
            </div>
             <div>
                <p className="mt-8 border-t-2 border-dashed w-48 text-center pt-2">যাচাইকারী কর্মকর্তার স্বাক্ষর</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
