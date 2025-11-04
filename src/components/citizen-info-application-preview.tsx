
'use client';

import type { z } from 'zod';
import Image from 'next/image';
import { ApplicationSchema, type AddressSchema as AddressSchemaType } from '@/lib/schema';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { divisions } from '@/lib/address-data';

type ApplicationData = z.infer<typeof ApplicationSchema>;

interface PreviewProps {
  data: ApplicationData;
}

const getBanglaNames = (address: { division: string; district: string; upazila: string; union: string; }) => {
  const division = divisions.find(d => d.name_en === address.division);
  if (!division) return { union: address.union, upazila: address.upazila, district: address.district, division: address.division };

  const district = division.districts.find(d => d.name_en === address.district);
  if (!district) return { union: address.union, upazila: address.upazila, district: address.district, division: division.name_bn };
  
  const upazila = district.upazilas.find(u => u.name_en === address.upazila);
  if (!upazila) return { union: address.union, upazila: address.upazila, district: district.name_bn, division: division.name_bn };
  
  const union = upazila.unions.find(u => u.name_en === address.union);

  return {
    union: union ? union.name_bn : address.union,
    upazila: upazila ? upazila.name_bn : address.upazila,
    district: district ? district.name_bn : address.district,
    division: division ? division.name_bn : address.division,
  };
};

const InfoRow = ({ label, value }: { label: string; value?: string | null }) => (
  <div className="grid grid-cols-3 gap-4 border-b py-2 text-sm">
    <div className="font-medium text-gray-600">{label}</div>
    <div className="col-span-2 text-gray-800">{value || 'N/A'}</div>
  </div>
);

const AddressDetails = ({ title, address }: { title: string; address: z.infer<typeof AddressSchemaType> }) => {
  const { union, upazila, district } = getBanglaNames(address);
  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
      <div className="text-sm text-gray-800">
        <span className="font-semibold">জেলা:</span> {district}, <span className="font-semibold">উপজেলা:</span> {upazila}, <span className="font-semibold">ইউনিয়ন:</span> {union}, <span className="font-semibold">ওয়ার্ড নং:</span> {address.ward}, <span className="font-semibold">গ্রাম:</span> {address.village}, <span className="font-semibold">বাড়ীর নাম:</span> {address.house_name}, <span className="font-semibold">হোল্ডিং নং:</span> {address.holding_no}
      </div>
    </div>
  );
};


export default function CitizenInfoApplicationPreview({ data }: PreviewProps) {
  
  const { union: unionBn, upazila: upazilaBn, district: districtBn } = getBanglaNames(data.permanent_address);
  
  const issueYear = new Date().getFullYear();
  const certificateNumber = `${issueYear}4195450200001`;

  return (
    <div className="bg-white p-8 font-sans">
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-4">
          <Image
              src={PlaceHolderImages.find(p => p.id === 'govt-logo')?.imageUrl as string}
              alt="Government Logo"
              width={60}
              height={60}
            />
          <div className='flex flex-col items-center'>
            <h1 className="font-headline text-2xl font-bold text-primary">
              {unionBn} ইউনিয়ন পরিষদ
            </h1>
            <p className="text-base text-muted-foreground">উপজেলা: {upazilaBn}, জেলা: {districtBn}</p>
          </div>
        </div>
        <div className="mt-4 rounded-full bg-primary/10 px-6 py-1 text-lg font-bold text-primary inline-block">
          নাগরিকত্ব সনদের জন্য আবেদন
        </div>
      </header>
      
      <main>
        <div className="flex justify-between items-start mb-6">
            <p className="text-sm">আবেদন আইডি: <span className="font-bold">{data.application_id}</span></p>
            <p className="text-sm">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
        </div>

        <div className="grid grid-cols-12 gap-8">
            <div className="col-span-9 space-y-2">
                <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">আবেদনকারীর তথ্য</h2>
                <InfoRow label="নাম (বাংলায়)" value={data.applicant_name} />
                <InfoRow label="জন্ম তারিখ" value={new Date(data.applicant_dob).toLocaleDateString('bn-BD')} />
                <InfoRow label="জন্ম নিবন্ধন নম্বর" value={data.applicant_nid} />
                 <InfoRow label="মোবাইল নম্বর" value={data.applicant_phone} />
                <InfoRow label="মৃত ব্যক্তির সহিত সম্পর্ক" value={data.applicant_relation} />
            </div>
            <div className="col-span-3 flex justify-center items-start">
                 <Image
                    src={data.photo}
                    alt="Applicant's Photo"
                    width={120}
                    height={150}
                    className="rounded-md border-2 border-primary/20 object-cover"
                  />
            </div>
        </div>
        
        <div className="mt-6">
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">পিতা, মাতা ও বিবাহিত হলে স্বামীর/স্ত্রীর তথ্য</h2>
             <InfoRow label="পিতার নাম" value={`${data.father_name_bn} (${data.father_name_en})`} />
             <InfoRow label="মাতার নাম" value={`${data.mother_name_bn} (${data.mother_name_en})`} />
             {data.spouse_name_bn && <InfoRow label="স্বামী/স্ত্রীর নাম" value={`${data.spouse_name_bn} (${data.spouse_name_en})`} />}
        </div>
        
         <div className="mt-6">
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">ঠিকানা</h2>
             <AddressDetails title="জন্মস্থান" address={data.birth_address} />
             {!data.is_permanent_same_as_birth && <AddressDetails title="স্থায়ী ঠিকানা" address={data.permanent_address} />}
             {(!data.is_current_same_as_permanent && !data.is_permanent_same_as_birth) && <AddressDetails title="বর্তমান ঠিকানা" address={data.current_address} />}
        </div>

        <div className="mt-12 space-y-2">
           <div className="flex items-start gap-2">
               <input type="checkbox" checked={data.declaration} readOnly className="mt-1" />
               <p className="text-sm">আমি সজ্ঞানে ঘোষণা করিতেছি যে, উপরে বর্ণিত যাবতীয় তথ্য সঠিক ও নির্ভুল। প্রদত্ত কোনো তথ্য ভুল বা মিথ্যা প্রমাণিত হলে আমি আইনত দায়ী থাকব।</p>
           </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-8 pt-16">
            <div className="text-center">
                <p className="border-t-2 border-dashed border-primary/50 px-8 pt-2 font-semibold text-primary">
                    যাচাইকারী
                </p>
                 <p className="text-sm">ওয়ার্ড মেম্বার</p>
            </div>
            <div className="text-center">
                 <p className="border-t-2 border-dashed border-primary/50 px-8 pt-2 font-semibold text-primary">
                    {data.applicant_signature_name}
                </p>
                 <p className="text-sm">আবেদনকারীর স্বাক্ষর</p>
            </div>
        </div>

      </main>
    </div>
  );
}
