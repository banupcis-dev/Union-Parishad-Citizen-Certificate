
"use client";

import type { ApplicationData } from "@/lib/types";

interface WarishCertificateProps {
  applicationData: ApplicationData;
}

export function WarishCertificate({ applicationData }: WarishCertificateProps) {
  if (!applicationData) return null;

  const {
    id,
    submissionDate,
    name_bn,
    father_name_bn,
    mother_name_bn,
    permanent_address,
    heirs,
    dod,
    certificate_comment,
  } = applicationData;

  const formattedSubmissionDate = new Date(submissionDate).toLocaleDateString('bn-BD', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const formattedDod = new Date(dod).toLocaleDateString('bn-BD', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  const getAddressLine = () => {
    return `${permanent_address.upazila}, ${permanent_address.district}`;
  };
  
  const getUnionName = (addr: typeof permanent_address) => {
    const unionData = addr.union.split(' / ');
    return unionData[0] || '';
  }
  
  const chairmanName = "মোঃ শাহজাহান মোল্লা";
  const unionName = getUnionName(permanent_address);
  const wardNo = permanent_address.ward;

  return (
    <div className="font-sans bg-white text-black p-8 border-8 border-green-700" style={{
        borderImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%23059669' stroke-width='16' stroke-dasharray='30%2c 10' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e") 10 / 1 / 0 stretch`
    }}>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার</h2>
        <h1 className="text-4xl font-bold text-green-800 my-2">{`${wardNo}নং ${unionName} ইউনিয়ন পরিষদ`}</h1>
        <p>{`${permanent_address.upazila}, ${permanent_address.district}`}</p>
      </div>

      <div className="flex justify-center my-6">
        <div className="relative">
            <h3 className="text-2xl font-bold border-2 border-green-700 rounded-md px-6 py-2 inline-block z-10 bg-white">
            ওয়ারিশ সনদ
            </h3>
            <div className="absolute top-1/2 left-0 w-full h-px bg-green-700 -z-0"></div>
        </div>
      </div>
      
      <div className="flex justify-between mb-8 text-lg">
        <p>স্মারক নং- <span className="font-mono">{id}</span></p>
        <p>তারিখ: <span className="font-mono">{formattedSubmissionDate}</span></p>
      </div>

      <div className="text-lg leading-loose space-y-3">
        <p>
          এই মর্মে প্রত্যয়ন করা যাইতেছে যে, <span className="font-semibold border-b border-dotted border-black px-2">{name_bn}</span>, 
          পিতা: <span className="font-semibold border-b border-dotted border-black px-2">{father_name_bn}</span>, 
          মাতা: <span className="font-semibold border-b border-dotted border-black px-2">{mother_name_bn}</span>,
          গ্রাম: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.village}</span>,
          ডাকঘর: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.post_office}</span>,
          ওয়ার্ড নং: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.ward}</span>,
          উপজেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.upazila}</span>,
          জেলা: <span className="font-semibold border-b border-dotted border-black px-2">{permanent_address.district}</span>
          - অত্র ইউনিয়নের একজন স্থায়ী বাসিন্দা ছিলেন। তিনি গত <span className="font-semibold border-b border-dotted border-black px-2">{formattedDod}</span> তারিখে মৃত্যুবরণ করেন।
          মৃত্যুকালে তিনি নিম্নবর্ণিত ওয়ারিশগণকে রাখিয়া যান।
        </p>
        
        {certificate_comment && <p>{certificate_comment}</p>}

        <h4 className="text-xl font-bold pt-6 pb-2 text-center underline">ওয়ারিশগণের তালিকা</h4>
        <div className="w-full">
          <table className="w-full border-collapse border border-black">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black px-4 py-2">ক্রমিক নং</th>
                <th className="border border-black px-4 py-2">ওয়ারিশের নাম</th>
                <th className="border border-black px-4 py-2">সম্পর্ক</th>
                <th className="border border-black px-4 py-2">বয়স</th>
                <th className="border border-black px-4 py-2">মন্তব্য</th>
              </tr>
            </thead>
            <tbody>
              {heirs.map((heir) => (
                <tr key={heir.serial_no}>
                  <td className="border border-black px-4 py-2 text-center">{heir.serial_no}</td>
                  <td className="border border-black px-4 py-2">{heir.name}</td>
                  <td className="border border-black px-4 py-2 text-center">{heir.relation}</td>
                  <td className="border border-black px-4 py-2 text-center">{heir.age}</td>
                  <td className="border border-black px-4 py-2">{heir.comment}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="pt-4">আমি তাঁহার ওয়ারিশগণের সর্বাঙ্গীন মঙ্গল কামনা করি।</p>
      </div>

      <div className="flex justify-end mt-24">
        <div className="text-center">
            <p className="border-t-2 border-dashed border-black pt-2 font-semibold">{chairmanName}</p>
            <p>চেয়ারম্যান</p>
            <p>{`${wardNo}নং ${unionName} ইউনিয়ন পরিষদ`}</p>
            <p>{getAddressLine()}</p>
        </div>
      </div>

       <div className="text-center text-xs mt-16 text-green-700 print-footer">
        <p>■ এই সনদ অনলাইন ও অফলাইন উভয় ক্ষেত্রে যাচাইযোগ্য।</p>
      </div>

    </div>
  );
}

    
