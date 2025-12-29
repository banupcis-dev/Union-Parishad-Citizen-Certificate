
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
        <div className="mt-8 flex flex-col gap-4">
          <Button asChild>
            <Link href="/citizen-info">নাগরিক সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/character-certificate">চারিত্রিক সনদের জন্য আবেদন করুন</Link>
          </Button>
          <Button asChild>
            <Link href="/family-certificate">পারিবারিক সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/annual-income-certificate">বার্ষিক আয়ের সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/married-certificate">বিবাহিত সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/single-married-certificate">একমাত্র বিবাহিত সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/unmarried-certificate">অবিবাহিত সনদের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild>
            <Link href="/heir-certificate">ওয়ারিশ সনদের জন্য আবেদন করুন</Link>
          </Button>
          <Button asChild>
            <Link href="/trade-license">ট্রেড লাইসেন্সের জন্য আবেদন করুন</Link>
          </Button>
          <Button asChild>
            <Link href="/same-name-certificate">একই নামের প্রত্যয়ন পত্রের জন্য আবেদন করুন</Link>
          </Button>
           <Button asChild variant="outline">
            <Link href="/border-styles">বর্ডারের নমুনা দেখুন</Link>
          </Button>
           <Button asChild variant="secondary">
            <Link href="/dashboard">ড্যাশবোর্ড দেখুন</Link>
          </Button>
           <Button asChild variant="default">
            <Link href="/banupcis">Banupcis লগইন করুন</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
