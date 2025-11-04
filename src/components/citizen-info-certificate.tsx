
'use client';

import type { z } from 'zod';
import Image from 'next/image';
import { CitizenInfoSchema } from '@/lib/schema';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { divisions } from '@/lib/address-data';

type CitizenInfo = z.infer<typeof CitizenInfoSchema>;

interface CertificateProps {
  data: CitizenInfo;
}

const getBanglaNames = (address: { division: string; district: string; upazila: string; union: string; }) => {
  const division = divisions.find(d => d.name_en === address.division);
  if (!division) return { union: address.union, upazila: address.upazila, district: address.district };

  const district = division.districts.find(d => d.name_en === address.district);
  if (!district) return { union: address.union, upazila: address.upazila, district: address.district };

  const upazila = district.upazilas.find(u => u.name_en === address.upazila);
  if (!upazila) return { union: address.union, upazila: address.upazila, district: district.name_bn };
  
  const union = upazila.unions.find(u => u.name_en === address.union);

  return {
    union: union ? union.name_bn : address.union,
    upazila: upazila ? upazila.name_bn : address.upazila,
    district: district ? district.name_bn : address.district,
  };
};


export default function CitizenInfoCertificate({ data }: CertificateProps) {
  
  const { union: unionBn, upazila: upazilaBn, district: districtBn } = getBanglaNames(data.permanent_address);
  
  const issueYear = new Date().getFullYear();
  const certificateNumber = `${issueYear}4195450200001`;

  return (
    <div id="certificate-wrapper" className="bg-card font-sans p-8">
      <div className="relative border-4 border-primary/50 p-4">
         <div className="absolute inset-0 border-2 border-dashed border-primary/30 m-2"></div>
        <div className="relative z-10">
          <header className="mb-8 border-b-2 border-primary pb-4 text-center">
            <div className="flex items-center justify-center gap-4">
              <Image
                  src={PlaceHolderImages.find(p => p.id === 'govt-logo')?.imageUrl as string}
                  alt="Government Logo"
                  width={80}
                  height={80}
                />
              <div className='flex flex-col items-center'>
                <p className="text-xl font-bold">গণপ্রজাতন্ত্রী বাংলাদেশ স্থানীয় সরকার</p>
                <h1 className="font-headline text-3xl font-bold text-primary mt-2">
                  {unionBn} ইউনিয়ন পরিষদ
                </h1>
                <p className="text-base text-muted-foreground">উপজেলা: {upazilaBn}, জেলা: {districtBn}</p>
              </div>
            </div>
            <div className="mt-4 rounded-full bg-primary/10 px-6 py-1 text-lg font-bold text-primary inline-block">
              নাগরিকত্ব সনদ
            </div>
          </header>

          <main className="space-y-6">
            <div className="flex justify-between items-start">
                <p className="text-sm">সিসিএন: {certificateNumber}</p>
                <p className="text-sm">তারিখ: {new Date(data.date).toLocaleDateString('bn-BD')}</p>
            </div>

            <div className="flex gap-8">
              <div className="flex-grow space-y-4">
                <p className="text-justify leading-relaxed">
                  এই মর্মে প্রত্যয়ন করা যাইতেছে যে, {data.name_bn}, পিতা/স্বামী: {data.father_name_bn}, মাতা: {data.mother_name_bn}, গ্রাম: {data.permanent_address.village}, ডাকঘর: {data.permanent_address.post_office}, উপজেলা: {upazilaBn}, জেলা: {districtBn}, তিনি {data.permanent_address.ward} নং ওয়ার্ডের একজন {data.resident_type} বাসিন্দা এবং আমার পরিচিত। তিনি জন্মসূত্রে বাংলাদেশের নাগরিক।
                </p>
                <p className="text-justify leading-relaxed">
                  আমি তাহার জীবনের সর্বাঙ্গীন উন্নতি ও মঙ্গল কামনা করি।
                </p>
              </div>
              <div className="flex-shrink-0">
                <Image
                    src={data.photo}
                    alt="Applicant's Photo"
                    width={120}
                    height={150}
                    className="rounded-md border-2 border-primary/20 object-cover"
                  />
              </div>
            </div>
            
            <div className="mt-24 pt-16 text-center">
                <p className="border-t-2 border-dashed border-primary/50 pt-4 font-bold text-primary">
                    চেয়ারম্যান
                </p>
                <p className="text-sm">{unionBn} ইউনিয়ন পরিষদ</p>
            </div>
          </main>

          <footer className="mt-12 text-center text-xs text-muted-foreground">
            <p>সনদটি অনলাইনে যাচাই করতে ভিজিট করুন: [আপনার ইউনিয়ন পরিষদের ওয়েবসাইট]</p>
            <p>This certificate is digitally signed and does not require a physical signature.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
