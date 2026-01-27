
'use client';

import type { z } from 'zod';
import Image from 'next/image';
import { TradeLicenseSchema, type AddressSchema as AddressSchemaType } from '@/lib/schema';
import { BanupcisLogo } from '@/components/banupcis-logo';
import { divisions } from '@/lib/address-data';

type ApplicationData = z.infer<typeof TradeLicenseSchema>;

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
    <div className="flex justify-between border-b py-2 text-sm">
        <span className="font-medium text-gray-600">{label}</span>
        <span className="text-gray-800">{value || 'N/A'}</span>
    </div>
);

const AddressDetails = ({ title, address, isSameAs, addressType = 'permanent' }: { title: string; address: z.infer<typeof AddressSchemaType>; isSameAs?: boolean | string, addressType?: 'business' | 'permanent' }) => {
  if (isSameAs) {
    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
        <p className="italic text-gray-600 text-sm">{typeof isSameAs === 'boolean' ? 'পূর্ববর্তী ঠিকানার অনুরুপ' : isSameAs}</p>
      </div>
    );
  }

  const { union, upazila, district, division } = getBanglaNames(address);
  
  const getLabel = (type: 'post_office' | 'village' | 'house_name' | 'holding_no') => {
    if (addressType === 'business') {
        if (type === 'post_office') return 'বাজারের নাম / Bazar Name';
        if (type === 'village') return 'মার্কেটের নাম / Market Name';
        if (type === 'house_name') return 'দোকানের নাম / Shop Name';
        if (type === 'holding_no') return 'দোকান নম্বর / Shop No.';
    }
    if (type === 'post_office') return 'পোষ্ট অফিস / Post Office';
    if (type === 'village') return 'গ্রাম / Village';
    if (type === 'house_name') return 'বাড়ীর নাম / House Name';
    if (type === 'holding_no') return 'হোল্ডিং নং / Holding No.';
    return '';
  };
  
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
      <div className="space-y-2">
        <InfoRow label="জেলা / District" value={`${district} / ${address.district}`} />
        <InfoRow label="উপজেলা / Upazila" value={`${upazila} / ${address.upazila}`} />
        <InfoRow label="ইউনিয়ন / Union" value={`${union} / ${address.union}`} />
        <div className='print-hidden'>
          <InfoRow label="দেশ / Country" value={`বাংলাদেশ / Bangladesh`} />
          <InfoRow label="বিভাগ / Division" value={`${division} / ${address.division}`} />
          <InfoRow label="ওয়ার্ড নং / Ward No." value={address.ward} />
          <InfoRow label={getLabel('post_office')} value={`${address.post_office} / ${address.post_office_en}`} />
          <InfoRow label={getLabel('village')} value={`${address.village} / ${address.village_en}`} />
          <InfoRow label={getLabel('house_name')} value={`${address.house_name} / ${address.house_name_en}`} />
          <InfoRow label={getLabel('holding_no')} value={`${address.holding_no} / ${address.holding_no_en}`} />
        </div>
      </div>
    </div>
  );
};


export default function TradeLicenseApplicationPreview({ data }: PreviewProps) {
  
  const { union: unionBn, upazila: upazilaBn, district: districtBn } = getBanglaNames(data.permanent_address);

  return (
    <div className="bg-white p-8 font-sans">
      <header className="mb-8 text-center">
        <div className="flex items-center justify-center gap-4">
          <BanupcisLogo className="h-16 w-16" />
          <div className='flex flex-col items-center'>
            <h1 className="font-headline text-2xl font-bold text-primary">
              {unionBn} ইউনিয়ন পরিষদ
            </h1>
            <p className="text-base text-muted-foreground">উপজেলা: {upazilaBn}, জেলা: {districtBn}</p>
          </div>
        </div>
        <div className="mt-4 rounded-full bg-primary/10 px-6 py-1 text-lg font-bold text-primary inline-block">
          ট্রেড লাইসেন্সের জন্য আবেদন
        </div>
      </header>
      
      <main>
        <div className="flex justify-between items-start mb-6">
            <p className="text-sm">আবেদন আইডি: <span className="font-bold">{data.application_id}</span></p>
            <p className="text-sm">তারিখ: {new Date(data.date).toLocaleDateString('bn-BD')}</p>
        </div>
        
        <div className="space-y-2">
            <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">ব্যবসার তথ্য</h2>
            <InfoRow label="ব্যবসার নাম" value={`${data.business_name} / ${data.business_name_en}`} />
            <InfoRow label="ব্যবসার ধরণ" value={`${data.business_type} / ${data.business_type_en}`} />
            <InfoRow label="মূলধনের পরিমাণ" value={`${data.capital_amount} টাকা`} />
             <AddressDetails title="ব্যবসায়িক ঠিকানা" address={data.current_address} addressType="business" />
        </div>

        <div className="grid grid-cols-12 gap-8 mt-6">
            <div className="col-span-9 space-y-2">
                <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">প্রোপ্রাইটরের তথ্য</h2>
                <InfoRow label="নাম (বাংলায়)" value={data.name_bn} />
                <InfoRow label="Name (in English)" value={data.name_en} />
                <InfoRow label="জন্ম তারিখ" value={new Date(data.dob).toLocaleDateString('bn-BD')} />
                <InfoRow label="জন্ম নিবন্ধন নম্বর" value={data.nid} />
                 <InfoRow label="লিঙ্গ" value={data.gender} />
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
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">পিতা ও মাতার তথ্য</h2>
             <InfoRow label="পিতার নাম" value={`${data.father_name_bn} (${data.father_name_en})`} />
             <InfoRow label="মাতার নাম" value={`${data.mother_name_bn} (${data.mother_name_en})`} />
        </div>
        
         <div className="mt-6">
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">স্থায়ী ঠিকানা</h2>
             <AddressDetails title="স্থায়ী ঠিকানা" address={data.permanent_address} isSameAs={data.is_permanent_same_as_current} />
        </div>

        <div className="mt-12 space-y-2">
           <div className="flex items-start gap-2">
               <input type="checkbox" checked={data.declaration} readOnly className="mt-1" />
               <p className="text-sm">আমি সজ্ঞানে ঘোষণা করিতেছি যে, উপরে বর্ণিত যাবতীয় তথ্য সঠিক ও নির্ভুল। প্রদত্ত কোনো তথ্য ভুল বা মিথ্যা প্রমাণিত হলে আমি আইনত দায়ী থাকব।</p>
           </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-8">
            <div className="text-center">
                <p className="border-t-2 border-dashed border-primary/50 pt-2 font-semibold text-primary">
                    ওয়ার্ড মেম্বারের স্বাক্ষর
                </p>
            </div>
            <div className="text-center">
                 <p className="border-t-2 border-dashed border-primary/50 pt-2 font-semibold text-primary">
                    {data.signature}
                </p>
                 <p className="text-sm">আবেদনকারীর স্বাক্ষর</p>
            </div>
        </div>
        
         <div className="mt-20 flex justify-center text-center">
          <div>
            <p className="border-t-2 border-dashed border-primary/50 px-8 pt-2 font-bold text-primary">
              ইউপি চেয়ারম্যান কর্তৃক অনুমোদিত
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}
