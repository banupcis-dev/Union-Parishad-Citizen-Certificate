
"use client";

import type { ApplicationData } from "@/lib/types";

interface NationalityCertificateProps {
  applicationData: ApplicationData;
}

export function NationalityCertificate({ applicationData }: NationalityCertificateProps) {
  if (!applicationData) return null;

  const {
    id,
    submissionDate,
    name_bn,
    name_en,
    father_name_bn,
    mother_name_bn,
    permanent_address,
    dob,
    nationality,
  } = applicationData;

  const formattedSubmissionDate = new Date(submissionDate).toLocaleDateString('bn-BD', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const formattedDob = dob ? new Date(dob).toLocaleDateString('bn-BD', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  }) : '';

  const getAddressLine = () => {
    return `হোমনা, কুমিল্লা`;
  };
  
  const getUnionName = (addr: typeof permanent_address) => {
    const unionData = addr.union.split(' / ');
    return `৮নং ${unionData[0] || ''} ইউনিয়ন পরিষদ`;
  }
  
  const chairmanName = "মোঃ শাহজাহান মোল্লা";
  const unionName = getUnionName(permanent_address);
  const addressLine = getAddressLine();

  return (
    <div className="font-sans bg-white text-black p-8 border-8 border-blue-800" style={{
        borderImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%231E40AF' stroke-width='16' stroke-dasharray='30%2c 10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e") 10 / 1 / 0 stretch`
    }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</h2>
        <h1 className="text-4xl font-bold text-blue-900 my-2">{unionName}</h1>
        <p>{addressLine}</p>
      </div>

      <div className="flex justify-center my-6">
        <div className="relative">
            <h3 className="text-2xl font-bold border-2 border-blue-800 rounded-md px-6 py-2 inline-block z-10 bg-white">
            নাগরিকত্ব সনদপত্র
            </h3>
            <div className="absolute top-1/2 left-0 w-full h-px bg-blue-800 -z-0"></div>
        </div>
      </div>
      
      <div className="flex justify-between mb-8 text-lg">
        <p>সনদ নং- <span className="font-mono">{id}</span></p>
        <p>তারিখ: <span className="font-mono">{formattedSubmissionDate}</span></p>
      </div>

      <div className="text-lg leading-loose space-y-3">
        <p>
          এই মর্মে প্রত্যয়ন করা যাইতেছে যে, <span className="font-semibold border-b border-dotted border-black px-2">{name_bn}</span> (ইংরেজিতে: <span className="font-semibold">{name_en}</span>),
          পিতা: <span className="font-semibold border-b border-dotted border-black px-2">{father_name_bn}</span>, 
          মাতা: <span className="font-semibold border-b border-dotted border-black px-2">{mother_name_bn}</span>,
          গ্রাম: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.village}</span>,
          ডাকঘর: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.post_office}</span>,
          ওয়ার্ড নং: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.ward}</span>,
          উপজেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.upazila}</span>,
          জেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.district}</span>
          - অত্র ইউনিয়নের একজন স্থায়ী বাসিন্দা এবং জন্মসূত্রে বাংলাদেশের নাগরিক। তাহার জন্ম তারিখ <span className="font-semibold border-b border-dotted border-black px-2">{formattedDob}</span>।
        </p>
        
        <p>উল্লেখিত ব্যক্তি অত্র ইউনিয়নের স্থায়ী বাসিন্দা এবং আমার বেশ পরিচিত ব্যক্তি। আমার জানামতে তার স্বভাব চরিত্র বেশ ভাল। সে রাষ্ট্র বিরোধী কোন কাজে জড়িত নয়। আমি তার উজ্জ্বল ভবিষ্যৎ কামনা করছি।</p>
      </div>

      <div className="flex justify-end mt-24">
        <div className="text-center">
            <p className="border-t-2 border-dashed border-black pt-2 font-semibold">{chairmanName}</p>
            <p>চেয়ারম্যান</p>
            <p>{unionName}</p>
            <p>{addressLine}</p>
        </div>
      </div>

       <div className="text-center text-xs mt-16 text-blue-800 print-footer">
        <p>■ এই সনদ অনলাইন ও অফলাইন উভয় ক্ষেত্রে যাচাইযোগ্য।</p>
      </div>

    </div>
  );
}
