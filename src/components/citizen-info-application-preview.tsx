
'use client';

import type { z } from 'zod';
import Image from 'next/image';
import { CitizenInfoSchema, type AddressSchema as AddressSchemaType } from '@/lib/schema';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { divisions } from '@/lib/address-data';
import { ApplicationData } from '@/lib/types';

// This component can receive either the raw form data or the full ApplicationData object from Firestore
type PreviewProps = {
  data: z.infer<typeof CitizenInfoSchema> | ApplicationData['formData'];
};

const getBanglaNames = (address?: { division: string; district: string; upazila: string; union: string; }) => {
  if (!address) {
    return { union: '', upazila: '', district: '', division: '' };
  }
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

const AddressDetails = ({ title, address, isSameAs }: { title: string; address?: z.infer<typeof AddressSchemaType>; isSameAs?: string | boolean }) => {
  if (isSameAs) {
    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
        <p className="italic text-gray-600 text-sm">{isSameAs === true ? 'পূর্ববর্তী ঠিকানার অনুরুপ' : isSameAs}</p>
      </div>
    );
  }

  if (!address) {
    return null;
  }

  const { union, upazila, district, division } = getBanglaNames(address);
  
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
          <InfoRow label="পোষ্ট অফিস / Post Office" value={`${address.post_office} / ${address.post_office_en}`} />
          <InfoRow label="গ্রাম / Village" value={`${address.village} / ${address.village_en}`} />
          <InfoRow label="বাড়ীর নাম / House Name" value={`${address.house_name} / ${address.house_name_en}`} />
          <InfoRow label="হোল্ডিং নং / Holding No." value={`${address.holding_no} / ${address.holding_no_en}`} />
        </div>
      </div>
    </div>
  );
};


export default function CitizenInfoApplicationPreview({ data: rawData }: PreviewProps) {
  if (!rawData) {
    return null;
  }
  
  // The data prop can either be the raw form data or the full ApplicationData object
  // which has the form data nested under the `formData` key.
  const data = 'formData' in rawData && rawData.formData ? rawData.formData : rawData;
  
  const { union: unionBn, upazila: upazilaBn, district: districtBn } = getBanglaNames(data.permanent_address);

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
          নাগরিক সনদের জন্য আবেদন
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
                <InfoRow label="নাম (বাংলায়)" value={data.name_bn} />
                <InfoRow label="Name (in English)" value={data.name_en} />
                <InfoRow label="জন্ম তারিখ" value={new Date(data.dob).toLocaleDateString('bn-BD')} />
                <InfoRow label="জন্ম নিবন্ধন নম্বর" value={data.nid} />
                 <InfoRow label="লিঙ্গ" value={data.gender} />
                <InfoRow label="বাসিন্দা" value={data.resident_type} />
                <InfoRow label="পেশা" value={data.profession} />
                <InfoRow label="শিক্ষাগত যোগ্যতা" value={data.education} />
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
             <AddressDetails title="স্থায়ী ঠিকানা" address={data.permanent_address} isSameAs={data.is_permanent_same_as_birth ? 'জন্মস্থানের ঠিকানার অনুরুপ' : undefined} />
             <AddressDetails title="বর্তমান ঠিকানা" address={data.current_address} isSameAs={data.is_current_same_as_permanent ? 'স্থায়ী ঠিকানার অনুরুপ' : undefined} />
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
                    {data.applicant_signature_name}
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
