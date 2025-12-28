
'use client';

import type { z } from 'zod';
import Image from 'next/image';
import { HeirCertificateSchema, type AddressSchema as AddressSchemaType } from '@/lib/schema';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { divisions } from '@/lib/address-data';

type ApplicationData = z.infer<typeof HeirCertificateSchema>;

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

const AddressDetails = ({ title, address, isSameAs }: { title: string; address: z.infer<typeof AddressSchemaType>; isSameAs?: string }) => {
  if (isSameAs) {
    return (
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
        <p className="italic text-gray-600 text-sm">{isSameAs}</p>
      </div>
    );
  }

  const { union, upazila, district, division } = getBanglaNames(address);
  
  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-primary mb-2 border-b-2 border-primary/20 pb-1">{title}</h3>
      <table className="w-full text-sm text-left">
        <tbody>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">দেশ / Country</td>
            <td className="py-2 text-gray-800">বাংলাদেশ / Bangladesh</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">বিভাগ / Division</td>
            <td className="py-2 text-gray-800">{division} / {address.division}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">জেলা / District</td>
            <td className="py-2 text-gray-800">{district} / {address.district}</td>
          </tr>
          <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">উপজেলা / Upazila</td>
            <td className="py-2 text-gray-800">{upazila} / {address.upazila}</td>
          </tr>
           <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">ইউনিয়ন / Union</td>
            <td className="py-2 text-gray-800">{union} / {address.union}</td>
          </tr>
           <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">ওয়ার্ড নং / Ward No.</td>
            <td className="py-2 text-gray-800">{address.ward}</td>
          </tr>
           <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">পোষ্ট অফিস / Post Office</td>
            <td className="py-2 text-gray-800">{address.post_office} / {address.post_office_en}</td>
          </tr>
           <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">গ্রাম / Village</td>
            <td className="py-2 text-gray-800">{address.village} / {address.village_en}</td>
          </tr>
           <tr className="border-b">
            <td className="py-2 font-medium text-gray-600 pr-4">বাড়ীর নাম / House Name</td>
            <td className="py-2 text-gray-800">{address.house_name} / {address.house_name_en}</td>
          </tr>
           <tr>
            <td className="py-2 font-medium text-gray-600 pr-4">হোল্ডিং নং / Holding No.</td>
            <td className="py-2 text-gray-800">{address.holding_no} / {address.holding_no_en}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};


export default function HeirCertificateApplicationPreview({ data }: PreviewProps) {
  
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
          ওয়ারিশ সনদের জন্য আবেদন
        </div>
      </header>
      
      <main>
        <div className="flex justify-between items-start mb-6">
            <p className="text-sm">আবেদন আইডি: <span className="font-bold">{data.application_id}</span></p>
            <p className="text-sm">তারিখ: {new Date(data.date || new Date()).toLocaleDateString('bn-BD')}</p>
        </div>

        <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">আবেদনকারীর তথ্য</h2>
        <InfoRow label="নাম (বাংলায়)" value={data.applicant_name} />
        <InfoRow label="জন্ম তারিখ" value={new Date(data.applicant_dob).toLocaleDateString('bn-BD')} />
        <InfoRow label="জন্ম নিবন্ধন নম্বর" value={data.applicant_nid} />
        <InfoRow label="মোবাইল নম্বর" value={data.applicant_phone} />
        <InfoRow label="মৃত ব্যক্তির সহিত সম্পর্ক" value={data.applicant_relation} />

        <div className="grid grid-cols-12 gap-8 mt-6">
            <div className="col-span-9 space-y-2">
                <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">মৃত ব্যক্তির তথ্য</h2>
                <InfoRow label="নাম (বাংলায়)" value={data.name_bn} />
                <InfoRow label="Name (in English)" value={data.name_en} />
                <InfoRow label="মৃত্যুর তারিখ" value={new Date(data.dod).toLocaleDateString('bn-BD')} />
                <InfoRow label="মৃত্যু নিবন্ধন নম্বর" value={data.death_registration_no} />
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
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">পিতা, মাতা ও বিবাহিত হলে স্বামীর/স্ত্রীর তথ্য</h2>
             <InfoRow label="পিতার নাম" value={`${data.father_name_bn} (${data.father_name_en})`} />
             <InfoRow label="মাতার নাম" value={`${data.mother_name_bn} (${data.mother_name_en})`} />
             {data.is_married && data.spouse_name_bn && <InfoRow label="স্বামী/স্ত্রীর নাম" value={`${data.spouse_name_bn} (${data.spouse_name_en})`} />}
        </div>
        
         <div className="mt-6">
             <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">ঠিকানা</h2>
             <AddressDetails title="জন্মস্থান" address={data.birth_address} />
             <AddressDetails title="স্থায়ী ঠিকানা" address={data.permanent_address} isSameAs={data.is_permanent_same_as_birth ? 'জন্মস্থানের ঠিকানার অনুরুপ' : undefined} />
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4">ওয়ারিশগণের তালিকা</h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-primary/10">
                <th className="p-2 border">ক্রমিক নং / Serial No.</th>
                <th className="p-2 border">ওয়ারিশের নাম (বাংলায়)</th>
                <th className="p-2 border">ওয়ারিশের নাম (ইংরেজিতে)</th>
                <th className="p-2 border">জন্ম তারিখ</th>
                <th className="p-2 border">জন্ম নিবন্ধন নম্বর</th>
                <th className="p-2 border">সম্পর্ক (বাংলায়)</th>
                <th className="p-2 border">সম্পর্ক (ইংরেজিতে)</th>
                <th className="p-2 border">মন্তব্য (জীবিত/মৃত)</th>
              </tr>
            </thead>
            <tbody>
              {data.heirs.map((heir, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2 border text-center">{heir.serial_no}</td>
                  <td className="p-2 border">{heir.name}</td>
                  <td className="p-2 border">{heir.name_en}</td>
                  <td className="p-2 border">{new Date(heir.dob).toLocaleDateString('en-GB')}</td>
                  <td className="p-2 border">{heir.nid}</td>
                  <td className="p-2 border">{heir.relation}</td>
                  <td className="p-2 border">{heir.relation_en}</td>
                  <td className="p-2 border">{heir.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
            <p className="text-sm">(স্বাক্ষর ও সীল)</p>
          </div>
        </div>

      </main>
    </div>
  );
}
