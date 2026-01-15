
"use client";

import CitizenCertificateBook from "@/components/citizen-certificate-book";

export default function CitizenCertificateBookPage() {

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center">
          <h1 className="font-headline text-4xl font-bold text-primary">
            নাগরিক সনদের বই
          </h1>
          <p className="mt-2 text-muted-foreground">
            এখানে সকল অনুমোদিত নাগরিক সনদের তালিকা সংরক্ষিত আছে।
          </p>
        </div>
        <CitizenCertificateBook />
      </div>
    </main>
  );
}
