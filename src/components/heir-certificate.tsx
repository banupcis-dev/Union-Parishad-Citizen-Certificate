
'use client';

import type { z } from 'zod';
import { HeirCertificateSchema, type HeirSchema } from '@/lib/schema';
import { BanupcisLogo } from '@/components/banupcis-logo';
import { divisions } from '@/lib/address-data';

type ApplicationData = z.infer<typeof HeirCertificateSchema>;
type HeirData = z.infer<typeof HeirSchema>;

interface CertificateProps {
  data: ApplicationData;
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

export default function HeirCertificate({ data }: CertificateProps) {
  
  const { union: unionBn, upazila: upazilaBn, district: districtBn } = getBanglaNames(data.deceased_permanent_address);
  
  const dod = new Date(data.deceased_dod).toLocaleDateString('bn-BD');

  return (
    <div className={`border-container border-style-9`}>
      <div className={`border-style-9-inner h-full w-full`}>
        <div className="relative z-10 p-6">
          <header className="mb-8 text-center">
            <div className="flex items-center justify-center gap-4">
              <BanupcisLogo className="h-20 w-20" />
              <div className='flex flex-col items-center'>
                <p className="text-xl font-bold">গণপ্রজাতন্ত্রী বাংলাদেশ স্থানীয় সরকার</p>
                <h1 className="font-headline text-3xl font-bold text-primary mt-2">
                  {unionBn} ইউনিয়ন পরিষদ
                </h1>
                <p className="text-base text-muted-foreground">উপজেলা: {upazilaBn}, জেলা: {districtBn}</p>
              </div>
            </div>
            <div className="mt-4 rounded-full bg-primary/10 px-6 py-1 text-lg font-bold text-primary inline-block">
              ওয়ারিশ সনদ
            </div>
          </header>

          <main className="space-y-6">
            <div className="flex justify-between items-start">
                <p className="text-sm">স্মারক নং: {data.application_id}</p>
                <p className="text-sm">তারিখ: {new Date().toLocaleDateString('bn-BD')}</p>
            </div>

            <div>
                <p className="text-justify leading-relaxed">
                  এই মর্মে প্রত্যয়ন করা যাইতেছে যে, {data.deceased_name_bn}, পিতা: {data.deceased_father_name_bn}, মাতা: {data.deceased_mother_name_bn}, গ্রাম: {data.deceased_permanent_address.village}, ডাকঘর: {data.deceased_permanent_address.post_office}, উপজেলা: {upazilaBn}, জেলা: {districtBn} এর একজন স্থায়ী বাসিন্দা ছিলেন। তিনি গত {dod} তারিখে মৃত্যুবরণ করেন। মৃত্যুকালে তিনি নিম্নবর্ণিত ওয়ারিশগণকে রাখিয়া যান।
                </p>
            </div>
            
            <div className="mt-6">
                <h2 className="text-lg font-bold text-primary border-b-2 border-primary/30 pb-2 mb-4 text-center">ওয়ারিশগণের তালিকা</h2>
                <table className="w-full text-left text-sm border-collapse border border-slate-400">
                    <thead>
                        <tr className="bg-primary/10">
                            <th className="border border-slate-300 p-2">ক্রমিক নং</th>
                            <th className="border border-slate-300 p-2">নাম</th>
                            <th className="border border-slate-300 p-2">সম্পর্ক</th>
                            <th className="border border-slate-300 p-2">জন্ম তারিখ</th>
                            <th className="border border-slate-300 p-2">বর্তমান অবস্থা</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.heirs.map((heir: HeirData) => (
                            <tr key={heir.serial_no} className="border-b">
                                <td className="border border-slate-300 p-2">{heir.serial_no}</td>
                                <td className="border border-slate-300 p-2">{heir.name}</td>
                                <td className="border border-slate-300 p-2">{heir.relation}</td>
                                <td className="border border-slate-300 p-2">{new Date(heir.dob).toLocaleDateString('bn-BD')}</td>
                                <td className="border border-slate-300 p-2">{heir.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

             <div className="mt-6">
                <p className="text-justify leading-relaxed">
                  আমার জানামতে উপরোক্ত ওয়ারিশগণ ব্যতীত মৃত ব্যক্তির আর কোন ওয়ারিশ নাই।
                </p>
                <p className="text-justify leading-relaxed mt-4">
                  আমি তাহার/তাহাদের জীবনের সর্বাঙ্গীন উন্নতি ও মঙ্গল কামনা করি।
                </p>
            </div>

            <div className="mt-24 pt-16 text-right">
                <p className="inline-block border-t-2 border-dashed border-primary/50 px-8 pt-2 font-bold text-primary">
                    চেয়ারম্যান
                </p>
                <p className="text-sm">{unionBn} ইউনিয়ন পরিষদ</p>
            </div>
          </main>

          <footer className="mt-12 text-center text-xs text-muted-foreground print-hidden">
            <p>সনদটি অনলাইনে যাচাই করতে ভিজিট করুন: www.banupcis.gov.bd</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
