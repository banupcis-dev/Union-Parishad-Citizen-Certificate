
"use client";

import HeirCertificateBook from "@/components/heir-certificate-book";

export default function HeirCertificateBookPage() {
  return (
    <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
            <h1 className="font-headline text-3xl font-bold text-primary">
                ওয়ারিশ সনদের বই
            </h1>
            <p className="mt-2 text-muted-foreground">
                সকল অনুমোদিত ওয়ারিশ সনদের তালিকা।
            </p>
        </div>
        <HeirCertificateBook />
    </div>
  );
}
