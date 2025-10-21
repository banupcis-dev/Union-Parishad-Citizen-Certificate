
"use client";

import Image from "next/image";
import type { ApplicationData } from "@/lib/types";

interface CitizenCertificateProps {
  applicationData: ApplicationData;
}

export function CitizenCertificate({ applicationData }: CitizenCertificateProps) {
  if (!applicationData) return null;

  const {
    id,
    submissionDate,
    name_bn,
    father_name_bn,
    spouse_name_bn,
    mother_name_bn,
    permanent_address,
  } = applicationData;

  const formattedDate = new Date(submissionDate).toLocaleDateString('bn-BD', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const getAddressLine = (addr: typeof permanent_address) => {
    return `ডাকঘর: ${addr.post_office}, উপজেলা: ${addr.upazila}, জেলা: ${addr.district}, বাংলাদেশ।`;
  };
  
  const getUnionName = (addr: typeof permanent_address) => {
    const unionData = addr.union.split(' / ');
    return unionData[0] || '';
  }
  
  const chairmanName = "মোঃ শাহজাহান মোল্লা";
  const unionName = getUnionName(permanent_address);

  return (
    <div className="font-sans bg-white text-black p-8 border-8 border-green-700" style={{
        borderImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%23059669' stroke-width='16' stroke-dasharray='30%2c 10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e") 10 / 1 / 0 stretch`
    }}>
      <div className="text-center mb-6">
        <p>বিসমিল্লাহির রাহমানির রাহিম</p>
        <h2 className="text-2xl font-bold">গণপ্রজাতন্ত্রী বাংলাদেশ স্থানীয় সরকার</h2>
        <h1 className="text-4xl font-bold text-green-800 my-2">{`৮নং ${unionName} ইউনিয়ন পরিষদ`}</h1>
        <p>{getAddressLine(permanent_address)}</p>
      </div>

      <div className="flex justify-center my-6">
        <div className="relative">
            <h3 className="text-2xl font-bold border-2 border-green-700 rounded-md px-6 py-2 inline-block z-10 bg-white">
            চারিত্রিক/জাতীয়তা সনদ
            </h3>
            <div className="absolute top-1/2 left-0 w-full h-px bg-green-700 -z-0"></div>
        </div>
      </div>
      
      <div className="flex justify-between mb-8 text-lg">
        <p>ক্রমিক নং- <span className="font-mono">{id}</span></p>
        <p>তারিখ: <span className="font-mono">{formattedDate}</span></p>
      </div>

      <div className="text-lg leading-loose space-y-3">
        <p>
          প্রত্যয়ন করা যাইতেছে যে, জনাব/ জনাবা <span className="font-semibold border-b border-dotted border-black px-2">{name_bn}</span>, 
          পিতা/স্বামীর নাম <span className="font-semibold border-b border-dotted border-black px-2">{spouse_name_bn || father_name_bn}</span>, 
          মাতার নাম <span className="font-semibold border-b border-dotted border-black px-2">{mother_name_bn}</span>,
          গ্রাম <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.village}</span>,
          ডাকঘর: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.post_office}</span>,
          ওয়ার্ড নং <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.ward}</span>,
          উপজেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.upazila}</span>,
          জেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.district}</span>।
          তিনি অত্র ইউনিয়নের উপরিউক্ত গ্রামের স্থায়ী বাসিন্দা এবং আমি তাহাকে ব্যক্তিগতভাবে চিনি। 
          তাঁহার স্বভাব চরিত্র ও কর্মকান্ড ভাল। আমার জানামতে সে বাংলাদেশের আইন শৃংখলা ও রাষ্ট্র বিরোধী কোন অপরাধমূলক কাজে জড়িত নাই। 
          তিনি জন্ম সূত্রে বাংলাদেশী।
        </p>
        <p className="pt-4">আমি তাঁহার উজ্জ্বল ভবিষ্যৎ ও সফলতা কামনা করছি।</p>
      </div>

      <div className="flex justify-between mt-24">
        <div>
          <p className="border-t-2 border-dashed border-black pt-2">অফিসের সীলমোহর</p>
        </div>
        <div className="text-center">
            <p className="border-t-2 border-dashed border-black pt-2 font-semibold">{chairmanName}</p>
            <p>চেয়ারম্যান</p>
            <p>{`৮নং ${unionName} ইউনিয়ন পরিষদ`}</p>
            <p>হোমনা, কুমিল্লা।</p>
        </div>
      </div>

       <div className="text-center text-xs mt-16 text-green-700 print-footer">
        <p>■ গাছ লাগান পরিবেশ বাঁচান ■ বাল্য বিবাহ আইনত দন্ডনীয় ■ আপনার সন্তানকে স্কুলে পাঠান ■ শিশুর জন্ম নিবন্ধন নিশ্চিত করুন।</p>
      </div>

    </div>
  );
}
