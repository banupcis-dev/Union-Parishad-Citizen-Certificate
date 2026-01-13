
"use client";

import ApplicationList from "@/components/application-list";

export default function CitizenApplicationsPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="font-headline text-3xl font-bold text-primary">
            নাগরিক সনদের আবেদনসমূহ
          </h1>
          <p className="mt-1 text-muted-foreground">
            এখানে সকল নাগরিক সনদের আবেদন তালিকা আকারে দেখানো হয়েছে।
          </p>
        </div>
        <ApplicationList certificateType="নাগরিক সনদ" />
      </div>
    </main>
  );
}
