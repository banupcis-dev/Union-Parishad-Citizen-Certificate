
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

const DetailRow = ({ label, value }: { label: string; value: string | undefined }) => (
  <div className="grid grid-cols-3 gap-4 border-b py-2 text-sm">
    <dt className="font-medium text-muted-foreground">{label}</dt>
    <dd className="col-span-2">{value || 'N/A'}</dd>
  </div>
);

const getBanglaName = (divisionEn: string, districtEn: string, upazilaEn: string, unionEn: string) => {
  const division = divisions.find(d => d.name_en === divisionEn);
  if (!division) return { union: unionEn, upazila: upazilaEn, district: districtEn };

  const district = division.districts.find(d => d.name_en === districtEn);
  if (!district) return { union: unionEn, upazila: upazilaEn, district: district.name_bn };

  const upazila = district.upazilas.find(u => u.name_en === upazilaEn);
  if (!upazila) return { union: unionEn, upazila: upazila.name_bn, district: district.name_bn };
  
  const union = upazila.unions.find(u => u.name_en === unionEn);

  return {
    union: union ? union.name_bn : unionEn,
    upazila: upazila ? upazila.name_bn : upazilaEn,
    district: district ? district.name_bn : districtEn,
  };
};


export default function CitizenInfoCertificate({ data }: CertificateProps) {
  
  const { 
    union: unionBn, 
    upazila: upazilaBn, 
    district: districtBn 
  } = getBanglaName(data.permanent_address.division, data.permanent_address.district, data.permanent_address.upazila, data.permanent_address.union);
  
  const { 
    upazila: permanentUpazilaBn,
    district: permanentDistrictBn 
  } = getBanglaName(data.permanent_address.division, data.permanent_address.district, data.permanent_address.upazila, data.permanent_address.union);

  return (
    <div id="certificate-wrapper" className="bg-card p-8 font-sans">
      <header className="mb-8 border-b-2 border-primary pb-4 text-center">
        <div className="flex items-center justify-center gap-4">
           <Image
              src={PlaceHolderImages.find(p => p.id === 'govt-logo')?.imageUrl as string}
              alt="Government Logo"
              width={80}
              height={80}
            />
          <div>
            <h2 className="text-xl font-bold text-primary">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</h2>
            <h1 className="font-headline text-3xl font-bold text-primary">
              {unionBn} ইউনিয়ন পরিষদ
            </h1>
            <p className="text-sm text-muted-foreground">উপজেলা: {upazilaBn}, জেলা: {districtBn}</p>
          </div>
        </div>
        <div className="mt-4 rounded-full bg-primary/10 px-6 py-1 text-lg font-bold text-primary inline-block">
          নাগরিকত্ব সনদ
        </div>
      </header>

      <main className="space-y-6">
        <div className="flex justify-between items-start">
            <p className="text-sm">স্মারক নং: {`ইউপি/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`}</p>
            <p className="text-sm">তারিখ: {new Date(data.date).toLocaleDateString('bn-BD')}</p>
        </div>

        <div className="flex gap-8">
          <div className="flex-grow space-y-2">
            <p className="text-justify leading-relaxed">
              এই মর্মে প্রত্যয়ন করা যাইতেছে যে, {data.name_bn}, পিতা/স্বামী: {data.father_name_bn}, মাতা: {data.mother_name_bn}, গ্রাম: {data.permanent_address.village}, ডাকঘর: {data.permanent_address.post_office}, উপজেলা: {permanentUpazilaBn}, জেলা: {permanentDistrictBn}, তিনি {data.permanent_address.ward} নং ওয়ার্ডের একজন {data.resident_type} বাসিন্দা এবং আমার পরিচিত। তিনি জন্মসূত্রে বাংলাদেশের নাগরিক।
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

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 pt-16">
            <div className="text-center">
                <p className="border-t pt-2">আবেদনকারীর স্বাক্ষর</p>
                <p>{data.applicant_signature_name}</p>
            </div>
            <div className="text-center">
                <p className="border-t pt-2">যাচাইকারীর স্বাক্ষর</p>
                <p>{data.verifier_name || '.............'}</p>
            </div>
        </div>
        <div className="mt-16 text-center">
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
  );
}
