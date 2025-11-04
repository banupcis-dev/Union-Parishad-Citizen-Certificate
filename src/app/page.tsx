
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight lg:text-6xl font-headline">
          আবেদনপত্র প্লাটফর্মে স্বাগতম
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          আসুন আমরা একসাথে নতুন করে অ্যাপ্লিকেশনটি তৈরি করি।
        </p>
        <div className="mt-8 flex gap-4">
          <Button asChild>
            <Link href="/citizen-info">নাগরিক তথ্য ফরম পূরণ করুন</Link>
          </Button>
           <Button asChild variant="outline">
            <Link href="/border-styles">বর্ডারের নমুনা দেখুন</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
